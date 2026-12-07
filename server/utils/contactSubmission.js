import { getHeader, setResponseHeader, setResponseStatus } from 'h3';

const MAX_CONTACT_BODY_BYTES = 16 * 1024;
const CONTACT_RATE_LIMIT_PERIOD_SECONDS = 60;

class ContactBodyTooLargeError extends Error {}

function toUint8Array(chunk) {
  if (chunk instanceof Uint8Array) return chunk;
  if (typeof chunk === 'string') return new TextEncoder().encode(chunk);
  return new Uint8Array(chunk);
}

function joinChunks(chunks, totalBytes) {
  const body = new Uint8Array(totalBytes);
  let offset = 0;

  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return body;
}

function stopNodeRequestAfterResponse(event, requestStream) {
  requestStream.pause?.();

  const response = event.node?.res;
  if (
    typeof response?.once !== 'function' ||
    typeof requestStream.destroy !== 'function'
  ) {
    return;
  }

  setResponseHeader(event, 'Connection', 'close');
  response.once('finish', () => requestStream.destroy());
}

async function readBoundedRequestBody(event) {
  const contentLength = Number(getHeader(event, 'content-length'));
  if (
    Number.isSafeInteger(contentLength) &&
    contentLength > MAX_CONTACT_BODY_BYTES
  ) {
    throw new ContactBodyTooLargeError();
  }

  const requestBody = event.web?.request?.body;
  const requestStream = requestBody || event.node?.req;
  if (!requestStream) return new Uint8Array();

  const chunks = [];
  let totalBytes = 0;

  const appendChunk = (chunk) => {
    const bytes = toUint8Array(chunk);
    if (totalBytes + bytes.byteLength > MAX_CONTACT_BODY_BYTES) {
      throw new ContactBodyTooLargeError();
    }

    totalBytes += bytes.byteLength;
    chunks.push(bytes);
  };

  if (typeof requestStream.getReader === 'function') {
    const reader = requestStream.getReader();
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        appendChunk(value);
      }
    } catch (error) {
      if (error instanceof ContactBodyTooLargeError) {
        await reader.cancel().catch(() => {});
      }
      throw error;
    } finally {
      reader.releaseLock();
    }
  } else if (typeof requestStream[Symbol.asyncIterator] === 'function') {
    const iterator = requestStream[Symbol.asyncIterator]();
    while (true) {
      const { done, value } = await iterator.next();
      if (done) break;
      try {
        appendChunk(value);
      } catch (error) {
        if (!(error instanceof ContactBodyTooLargeError)) throw error;
        stopNodeRequestAfterResponse(event, requestStream);
        throw error;
      }
    }
  } else {
    throw new Error('Request body stream is not readable');
  }

  return joinChunks(chunks, totalBytes);
}

async function enforceContactRateLimit(event) {
  const bindings = event.context.cloudflare?.env;
  const limiter = bindings?.CONTACT_RATE_LIMITER;

  // Nuxt's local dev server does not have Cloudflare bindings. Production
  // Cloudflare requests fail closed when deployment configuration is missing.
  if (!limiter && import.meta.dev) return { allowed: true };
  if (!limiter || typeof limiter.limit !== 'function') {
    setResponseStatus(event, 503);
    return { allowed: false };
  }

  const clientIp = getHeader(event, 'cf-connecting-ip');
  if (!clientIp) {
    setResponseStatus(event, 503);
    return { allowed: false };
  }

  try {
    const { success } = await limiter.limit({ key: `contact:${clientIp}` });
    if (success) return { allowed: true };

    setResponseStatus(event, 429);
    setResponseHeader(
      event,
      'Retry-After',
      String(CONTACT_RATE_LIMIT_PERIOD_SECONDS)
    );
    return { allowed: false, limited: true };
  } catch {
    setResponseStatus(event, 503);
    return { allowed: false };
  }
}

const validatePayload = (payload) => {
  const fullName = String(payload?.fullName || '').trim();
  const email = String(payload?.email || '').trim();
  const message = String(payload?.message || '').trim();

  if (!fullName || fullName.length > 120) return 'Invalid fullName';
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160)
    return 'Invalid email';
  if (!message || message.length > 2500) return 'Invalid message';

  return null;
};

export async function handleContactSubmission(event, fetchImpl = fetch) {
  const rateLimit = await enforceContactRateLimit(event);
  if (!rateLimit.allowed) {
    if (rateLimit.limited) {
      return { success: false, error: 'Too many requests' };
    }
    return {
      success: false,
      error: 'Contact service is temporarily unavailable',
    };
  }

  const contentType = getHeader(event, 'content-type') || '';
  if (!contentType.includes('application/json')) {
    setResponseStatus(event, 415);
    return { success: false, error: 'Unsupported content type' };
  }

  let payload;
  try {
    const body = await readBoundedRequestBody(event);
    payload = JSON.parse(new TextDecoder().decode(body));
  } catch (error) {
    if (error instanceof ContactBodyTooLargeError) {
      setResponseStatus(event, 413);
      return { success: false, error: 'Request body is too large' };
    }

    setResponseStatus(event, 400);
    return { success: false, error: 'Invalid JSON body' };
  }

  const invalidReason = validatePayload(payload);
  if (invalidReason) {
    setResponseStatus(event, 400);
    return { success: false, error: invalidReason };
  }

  const config = useRuntimeConfig(event);
  const bindings = event.context.cloudflare?.env || {};
  const botToken = config.telegramBotToken || bindings.TELEGRAM_BOT_TOKEN;
  const chatId = config.telegramChatId || bindings.TELEGRAM_CHAT_ID;
  if (!botToken || !chatId) {
    setResponseStatus(event, 500);
    return { success: false, error: 'Server is not configured correctly' };
  }

  const text = [
    '📩 New Contact Form Submission',
    `👤 Name: ${String(payload.fullName).trim()}`,
    `📧 Email: ${String(payload.email).trim()}`,
    `📝 Message: ${String(payload.message).trim()}`,
  ].join('\n');

  try {
    const response = await fetchImpl(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: chatId, text }),
      }
    );

    if (!response.ok) {
      setResponseStatus(event, 502);
      return {
        success: false,
        error: `Telegram API request failed (status ${response.status})`,
      };
    }

    return { success: true };
  } catch {
    setResponseStatus(event, 500);
    return { success: false, error: 'Unable to process request' };
  }
}

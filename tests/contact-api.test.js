import assert from 'node:assert/strict';
import { Readable } from 'node:stream';
import { after, test } from 'node:test';

const originalDefineEventHandler = globalThis.defineEventHandler;
const originalUseRuntimeConfig = globalThis.useRuntimeConfig;

globalThis.defineEventHandler = (handler) => handler;
globalThis.useRuntimeConfig = (event) => event.context.runtimeConfig;

const [
  { default: contactApiHandler },
  { default: contactAliasHandler },
  { default: healthHandler },
] = await Promise.all([
  import('../server/api/contact.post.js'),
  import('../server/routes/contact.post.js'),
  import('../server/routes/health.get.js'),
]);

if (originalDefineEventHandler === undefined) {
  delete globalThis.defineEventHandler;
} else {
  globalThis.defineEventHandler = originalDefineEventHandler;
}

function createEvent({
  body = '',
  contentType = 'application/json',
  runtimeConfig = {},
  cloudflareEnv = {
    CONTACT_RATE_LIMITER: { limit: async () => ({ success: true }) },
  },
  contentLength = Buffer.byteLength(body),
  sourceIp = '203.0.113.10',
  chunks,
  webBody,
  requestStream,
} = {}) {
  const requestBody = Buffer.from(body);
  const req = requestStream || Readable.from(chunks ?? [requestBody]);
  req.method = 'POST';
  req.headers = {
    'content-type': contentType,
    'cf-connecting-ip': sourceIp,
    ...(contentLength == null
      ? {}
      : { 'content-length': String(contentLength) }),
  };
  const responseHeaders = new Headers();
  const responseListeners = new Map();
  const res = {
    statusCode: 200,
    setHeader(name, value) {
      responseHeaders.set(name, String(value));
    },
    getHeader(name) {
      return responseHeaders.get(name);
    },
    once(name, callback) {
      responseListeners.set(name, callback);
    },
    finish() {
      responseListeners.get('finish')?.();
    },
  };

  const event = {
    method: 'POST',
    node: { req, res },
    responseHeaders,
    bodyWasRead: () => req.readableDidRead,
    context: {
      runtimeConfig,
      cloudflare: { env: cloudflareEnv },
    },
  };
  if (webBody) event.web = { request: { body: webBody } };
  return event;
}

function validPayload(overrides = {}) {
  return JSON.stringify({
    fullName: 'John Doe',
    email: 'john@example.com',
    message: 'Hello',
    ...overrides,
  });
}

test('Nitro health route returns the application health contract', () => {
  assert.deepEqual(healthHandler(), {
    success: true,
    service: 'vue-my-portfolio-contact',
    status: 'ok',
    usage: {
      method: 'POST',
      endpoint: '/api/contact',
      contentType: 'application/json',
    },
  });
});

test('Nitro contact API rejects unsupported content types', async () => {
  const event = createEvent({ body: 'bad', contentType: 'text/plain' });
  const result = await contactApiHandler(event);

  assert.equal(event.node.res.statusCode, 415);
  assert.deepEqual(result, {
    success: false,
    error: 'Unsupported content type',
  });
});

test('Nitro contact API rejects malformed JSON and invalid payloads', async () => {
  const malformedEvent = createEvent({ body: '{' });
  const malformedResult = await contactApiHandler(malformedEvent);

  assert.equal(malformedEvent.node.res.statusCode, 400);
  assert.deepEqual(malformedResult, {
    success: false,
    error: 'Invalid JSON body',
  });

  const invalidEvent = createEvent({
    body: validPayload({ email: 'invalid' }),
  });
  const invalidResult = await contactApiHandler(invalidEvent);

  assert.equal(invalidEvent.node.res.statusCode, 400);
  assert.deepEqual(invalidResult, {
    success: false,
    error: 'Invalid email',
  });
});

test('Nitro contact API rejects declared oversized bodies before reading them', async (t) => {
  const originalFetch = globalThis.fetch;
  let telegramCalls = 0;
  t.after(() => {
    globalThis.fetch = originalFetch;
  });
  globalThis.fetch = async () => {
    telegramCalls += 1;
    return new Response('{}', { status: 200 });
  };

  const body = validPayload();
  const event = createEvent({ body, contentLength: 16 * 1024 + 1 });
  const result = await contactApiHandler(event);

  assert.equal(event.node.res.statusCode, 413);
  assert.equal(event.bodyWasRead(), false);
  assert.deepEqual(result, {
    success: false,
    error: 'Request body is too large',
  });
  assert.equal(telegramCalls, 0);
});

test('Nitro contact API caps streamed bodies without trusting Content-Length', async (t) => {
  const originalFetch = globalThis.fetch;
  let telegramCalls = 0;
  t.after(() => {
    globalThis.fetch = originalFetch;
  });
  globalThis.fetch = async () => {
    telegramCalls += 1;
    return new Response('{}', { status: 200 });
  };

  const body = `${validPayload()}${' '.repeat(16 * 1024 + 1)}`;
  const bytes = Buffer.from(body);
  const event = createEvent({
    body,
    contentLength: 1,
    chunks: [bytes.subarray(0, 8192), bytes.subarray(8192)],
  });
  const result = await contactAliasHandler(event);

  assert.equal(event.node.res.statusCode, 413);
  assert.deepEqual(result, {
    success: false,
    error: 'Request body is too large',
  });
  assert.equal(telegramCalls, 0);
});

test('Node contact streams stop reading after the byte limit', async () => {
  let nextCalls = 0;
  let destroyed = false;
  const requestStream = {
    headers: {},
    [Symbol.asyncIterator]() {
      return {
        async next() {
          nextCalls += 1;
          return nextCalls === 1
            ? { done: false, value: Buffer.alloc(16 * 1024 + 1) }
            : { done: false, value: Buffer.from('unread') };
        },
      };
    },
    pause() {},
    destroy() {
      destroyed = true;
    },
  };
  const event = createEvent({
    contentLength: null,
    requestStream,
  });

  const result = await contactApiHandler(event);

  assert.equal(event.node.res.statusCode, 413);
  assert.deepEqual(result, {
    success: false,
    error: 'Request body is too large',
  });
  assert.equal(nextCalls, 1);
  assert.equal(event.responseHeaders.get('connection'), 'close');
  assert.equal(destroyed, false);

  event.node.res.finish();
  assert.equal(destroyed, true);
});

test('Cloudflare Web request streams are capped and cancelled at the byte limit', async (t) => {
  const originalFetch = globalThis.fetch;
  let telegramCalls = 0;
  let streamCancelled = false;
  t.after(() => {
    globalThis.fetch = originalFetch;
  });
  globalThis.fetch = async () => {
    telegramCalls += 1;
    return new Response('{}', { status: 200 });
  };

  const body = `${validPayload()}${' '.repeat(16 * 1024 + 1)}`;
  const bytes = Buffer.from(body);
  const chunks = [bytes.subarray(0, 8192), bytes.subarray(8192)];
  let chunkIndex = 0;
  const webBody = new ReadableStream(
    {
      pull(controller) {
        if (chunkIndex < chunks.length) {
          controller.enqueue(chunks[chunkIndex]);
          chunkIndex += 1;
        }
      },
      cancel() {
        streamCancelled = true;
      },
    },
    { highWaterMark: 0 }
  );
  const event = createEvent({
    contentLength: null,
    webBody,
  });
  const result = await contactApiHandler(event);

  assert.equal(event.node.res.statusCode, 413);
  assert.deepEqual(result, {
    success: false,
    error: 'Request body is too large',
  });
  assert.equal(streamCancelled, true);
  assert.equal(telegramCalls, 0);
});

test('Nitro contact API accepts a body exactly at the byte limit', async (t) => {
  const originalFetch = globalThis.fetch;
  t.after(() => {
    globalThis.fetch = originalFetch;
  });
  globalThis.fetch = async () => new Response('{}', { status: 200 });

  const validBody = validPayload();
  const body = `${validBody}${' '.repeat(16 * 1024 - Buffer.byteLength(validBody))}`;
  const event = createEvent({
    body,
    runtimeConfig: {
      telegramBotToken: 'test-token',
      telegramChatId: 'test-chat',
    },
  });
  const result = await contactApiHandler(event);

  assert.equal(Buffer.byteLength(body), 16 * 1024);
  assert.equal(event.node.res.statusCode, 200);
  assert.deepEqual(result, { success: true });
});

test('both contact routes share a per-IP Cloudflare rate limit', async (t) => {
  const originalFetch = globalThis.fetch;
  const rateLimitKeys = [];
  let telegramCalls = 0;
  t.after(() => {
    globalThis.fetch = originalFetch;
  });
  globalThis.fetch = async () => {
    telegramCalls += 1;
    return new Response('{}', { status: 200 });
  };

  const cloudflareEnv = {
    CONTACT_RATE_LIMITER: {
      async limit({ key }) {
        rateLimitKeys.push(key);
        return { success: rateLimitKeys.length === 1 };
      },
    },
    TELEGRAM_BOT_TOKEN: 'test-token',
    TELEGRAM_CHAT_ID: 'test-chat',
  };
  const acceptedEvent = createEvent({
    body: validPayload(),
    cloudflareEnv,
  });
  const limitedEvent = createEvent({
    body: validPayload(),
    cloudflareEnv,
  });

  assert.deepEqual(await contactApiHandler(acceptedEvent), { success: true });
  assert.deepEqual(await contactAliasHandler(limitedEvent), {
    success: false,
    error: 'Too many requests',
  });
  assert.equal(limitedEvent.node.res.statusCode, 429);
  assert.equal(limitedEvent.responseHeaders.get('retry-after'), '60');
  assert.deepEqual(rateLimitKeys, [
    'contact:203.0.113.10',
    'contact:203.0.113.10',
  ]);
  assert.equal(telegramCalls, 1);
});

test('Cloudflare contact route fails closed when the rate-limit binding is missing', async (t) => {
  const originalFetch = globalThis.fetch;
  let telegramCalls = 0;
  t.after(() => {
    globalThis.fetch = originalFetch;
  });
  globalThis.fetch = async () => {
    telegramCalls += 1;
    return new Response('{}', { status: 200 });
  };

  const event = createEvent({ body: validPayload(), cloudflareEnv: {} });
  const result = await contactApiHandler(event);

  assert.equal(event.node.res.statusCode, 503);
  assert.deepEqual(result, {
    success: false,
    error: 'Contact service is temporarily unavailable',
  });
  assert.equal(telegramCalls, 0);
});

test('Nitro contact API requires Telegram runtime configuration', async () => {
  const event = createEvent({ body: validPayload() });
  const result = await contactApiHandler(event);

  assert.equal(event.node.res.statusCode, 500);
  assert.deepEqual(result, {
    success: false,
    error: 'Server is not configured correctly',
  });
});

test('Nitro /contact alias sends a validated message to Telegram', async (t) => {
  const originalFetch = globalThis.fetch;
  t.after(() => {
    globalThis.fetch = originalFetch;
  });

  globalThis.fetch = async (url, options) => {
    assert.equal(
      String(url),
      'https://api.telegram.org/bottest-token/sendMessage'
    );
    assert.equal(options.method, 'POST');
    assert.equal(options.headers['Content-Type'], 'application/json');
    assert.deepEqual(JSON.parse(options.body), {
      chat_id: 'test-chat',
      text: '📩 New Contact Form Submission\n👤 Name: John Doe\n📧 Email: john@example.com\n📝 Message: Hello',
    });
    return new Response('{}', { status: 200 });
  };

  const event = createEvent({
    body: validPayload(),
    cloudflareEnv: {
      CONTACT_RATE_LIMITER: { limit: async () => ({ success: true }) },
      TELEGRAM_BOT_TOKEN: 'test-token',
      TELEGRAM_CHAT_ID: 'test-chat',
    },
  });
  const result = await contactAliasHandler(event);

  assert.equal(event.node.res.statusCode, 200);
  assert.deepEqual(result, { success: true });
});

test('Nitro contact API reports Telegram failures', async (t) => {
  const originalFetch = globalThis.fetch;
  t.after(() => {
    globalThis.fetch = originalFetch;
  });

  globalThis.fetch = async () => new Response('{}', { status: 503 });

  const event = createEvent({
    body: validPayload(),
    cloudflareEnv: {
      CONTACT_RATE_LIMITER: { limit: async () => ({ success: true }) },
      TELEGRAM_BOT_TOKEN: 'test-token',
      TELEGRAM_CHAT_ID: 'test-chat',
    },
  });
  const result = await contactApiHandler(event);

  assert.equal(event.node.res.statusCode, 502);
  assert.deepEqual(result, {
    success: false,
    error: 'Telegram API request failed (status 503)',
  });
});

after(() => {
  if (originalUseRuntimeConfig === undefined) {
    delete globalThis.useRuntimeConfig;
  } else {
    globalThis.useRuntimeConfig = originalUseRuntimeConfig;
  }
});

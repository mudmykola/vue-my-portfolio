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
  cloudflareEnv = {},
} = {}) {
  const requestBody = Buffer.from(body);
  const req = Readable.from([requestBody]);
  req.method = 'POST';
  req.headers = {
    'content-type': contentType,
    'content-length': String(requestBody.length),
  };
  const res = { statusCode: 200 };

  return {
    method: 'POST',
    node: { req, res },
    context: {
      runtimeConfig,
      cloudflare: { env: cloudflareEnv },
    },
  };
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

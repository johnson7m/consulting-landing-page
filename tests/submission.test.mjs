import test from 'node:test';
import assert from 'node:assert/strict';
import { handler } from '../netlify/functions/submission-created.js';

test('Netlify events cannot forward, log or echo assessment or inquiry data', async t => {
  const send = t.mock.method(globalThis, 'fetch', async () => new Response());
  const log = t.mock.method(console, 'log', () => {});
  const error = t.mock.method(console, 'error', () => {});
  process.env.SPOT_GAP_ENGINE_WEBHOOK_URL = 'https://fixture.invalid/';
  process.env.SPOT_GAP_ENGINE_WEBHOOK_SECRET = 'synthetic';
  for (const form_name of ['assessment', 'systems-help', 'contact', 'branch-interest', 'field-notes', 'other']) {
    const body = JSON.stringify({ payload: { form_name, data: { email: 'test@example.invalid' } } });
    const result = await handler({ body });
    assert.equal(result.statusCode, 200);
    assert.doesNotMatch(result.body, /example|synthetic/);
  }
  for (const fn of [send, log, error]) assert.equal(fn.mock.callCount(), 0);
});

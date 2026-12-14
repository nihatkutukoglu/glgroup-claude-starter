import { randomUUID } from 'node:crypto';
import { expect, test } from '@playwright/test';

test('demo API enforces origin, format, idempotency and archived or missing IDs', async ({ request, baseURL }, info) => {
  test.skip(info.project.name !== 'chromium-desktop', 'Server behavior is browser-independent');
  const data = { locale: 'en', name: 'Ada Example', company: 'Example Parts', email: 'demo@example.test', message: 'Please send information about the marine piston.' };
  const key = randomUUID();
  const headers = { Origin: new URL(baseURL!).origin, 'Idempotency-Key': key };
  const send = (payload: object, extra: Record<string, string> = {}, path = '/api/rfq') =>
    request.post(path, { data: payload, headers: { ...headers, ...extra } });
  const [first, duplicate] = await Promise.all([send(data), send(data)]);
  expect(first.status()).toBe(200);
  expect(duplicate.status()).toBe(200);
  expect((await first.json()).reference).toBe((await duplicate.json()).reference);
  expect((await send({ ...data, message: 'A different request with the same key.' })).status()).toBe(409);
  expect((await send(data, { Origin: 'https://example.test' })).status()).toBe(403);
  expect((await send({ ...data, items: [{ id: 'missing-part', quantity: 2 }] })).status()).toBe(422);
  expect((await send({ ...data, website: 'test bot field' })).status()).toBe(422);
  expect((await send({ ...data, message: 'x'.repeat(25000) })).status()).toBe(413);
  expect((await send(data, { 'Content-Type': 'multipart/form-data' })).status()).toBe(415);
  expect((await send(data, { 'Idempotency-Key': randomUUID() }, '/api/contact')).status()).toBe(200);
  expect((await request.get('/api/health')).status()).toBe(200);
});

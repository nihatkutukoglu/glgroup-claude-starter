import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { byId } from '@/lib/catalog';
import { accept, allowRequest, demo } from '@/lib/delivery';
import { fields, kinds } from '@/lib/request-fields';
import { requestSchema } from '@/lib/request-schema';

const limit = 24 * 1024;
const reply = (status: number, json: object, headers: Record<string, string> = {}) =>
  NextResponse.json(json, { status, headers: { 'Cache-Control': 'no-store', ...headers } });

async function readBody(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) throw new Error('Body required');
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let bytes = 0;
  let result = '';
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) return JSON.parse(result + decoder.decode()) as unknown;
      bytes += value.byteLength;
      if (bytes > limit) {
        await reader.cancel();
        throw new RangeError('Body too large');
      }
      result += decoder.decode(value, { stream: true });
    }
  } finally {
    reader.releaseLock();
  }
}

export async function GET(_request: NextRequest, context: RouteContext<'/api/[kind]'>) {
  const { kind } = await context.params;
  if (kind !== 'health') return reply(404, { error: 'not_found' });
  return reply(200, { status: 'ok', mode: demo ? 'demo' : 'production' });
}

export async function POST(request: NextRequest, context: RouteContext<'/api/[kind]'>) {
  const { kind: name } = await context.params;
  const kind = kinds.find((value) => value === name);
  if (!kind) return reply(404, { error: 'not_found' });

  const origin = request.headers.get('origin');
  const vercelOrigin = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null;
  const allowedOrigins = demo ? [request.nextUrl.origin, vercelOrigin, process.env.SITE_URL] : [process.env.SITE_URL];
  if (!origin || !allowedOrigins.includes(origin) || request.headers.get('sec-fetch-site') === 'cross-site')
    return reply(403, { error: 'origin' });
  if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json')
    return reply(415, { error: 'content_type' });
  if (Number(request.headers.get('content-length')) > limit) return reply(413, { error: 'size' });
  const key = z.uuid().safeParse(request.headers.get('Idempotency-Key'));
  if (!key.success) return reply(400, { error: 'key' });

  try {
    if (!(await allowRequest(request.headers))) return reply(429, { error: 'rate' }, { 'Retry-After': '60' });
  } catch {
    return reply(503, { error: 'unavailable' });
  }
  let payload: unknown;
  try {
    payload = await readBody(request);
  } catch (error) {
    return error instanceof RangeError ? reply(413, { error: 'size' }) : reply(400, { error: 'json' });
  }
  const parsed = requestSchema.safeParse(payload);
  if (!parsed.success) {
    const issues = parsed.error.issues.map(({ path }) => path[0]);
    return reply(422, { error: 'invalid', fields: fields.filter((field) => issues.includes(field)) });
  }
  if (parsed.data.website) return reply(422, { error: 'invalid', fields: [] });
  if (parsed.data.items.some(({ id }) => !byId(id)) || (kind === 'contact' && parsed.data.items.length))
    return reply(422, { error: 'invalid', fields: ['items'] });

  const result = await accept(kind, key.data, parsed.data);
  if (result.status === 'accepted') return reply(200, { reference: result.reference, demo });
  if (result.status === 'conflict') return reply(409, { error: 'repeated_key' });
  return reply(503, { error: 'unavailable' });
}

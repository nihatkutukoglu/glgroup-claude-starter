import { createHash, createHmac } from 'node:crypto';
import { byId, categories } from './catalog';
import { copy, l } from './i18n';
import { requestCopy as r } from './request-copy';
import type { RequestKind } from './request-fields';
import type { RequestData } from './request-schema';

const interval = 60_000;
const timeToLive = 15 * interval;
const windows = new Map<string, { count: number; end: number }>();
const inFlight = new Map<string, { digest: string; end: number; task: Promise<boolean> }>();
export const demo = process.env.SITE_MODE !== 'production';
const hash = (value: string) => createHash('sha256').update(value).digest('hex');

function prune<T extends { end: number }>(map: Map<string, T>, now: number) {
  if (map.size >= 3000) {
    for (const [key, item] of map) if (item.end <= now) map.delete(key);
    return map.size < 3000;
  }
  return true;
}
function trustedClient(headers: Headers) {
  const forwarded = process.env.VERCEL === '1' ? headers.get('x-vercel-forwarded-for') :
    process.env.TRUSTED_IP_HEADER ? headers.get(process.env.TRUSTED_IP_HEADER) : null;
  return forwarded?.split(',')[0]?.trim().slice(0, 96) || 'same-origin';
}

export async function allowRequest(headers: Headers) {
  const now = Date.now();
  const client = trustedClient(headers);
  if (demo) {
    if (!prune(windows, now)) return false;
    const key = hash(client);
    const current = windows.get(key);
    const window = current && current.end > now ? current : { count: 0, end: now + interval };
    window.count++;
    windows.set(key, window);
    return window.count <= 36;
  }
  const { UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN, REQUEST_HASH_KEY } = process.env;
  if (!UPSTASH_REDIS_REST_URL || !UPSTASH_REDIS_REST_TOKEN || !REQUEST_HASH_KEY) throw new Error('Rate service unavailable');
  const identity = createHmac('sha256', REQUEST_HASH_KEY).update(client).digest('hex');
  const response = await fetch(UPSTASH_REDIS_REST_URL, {
    method: 'POST',
    headers: { Authorization: `Bearer ${UPSTASH_REDIS_REST_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(['EVAL', "local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],60) end; return n", '1', `gl:forms:${identity}`]),
    signal: AbortSignal.timeout(3000),
  });
  if (!response.ok) throw new Error('Rate service unavailable');
  const payload = await response.json();
  if (typeof payload.result !== 'number') throw new Error('Rate service unavailable');
  return payload.result <= 8;
}

const subject = { rfq: copy.request, contact: l('İletişim formu', 'Contact form', 'Kontaktformular') };
const localeLabel = l('Dil', 'Language', 'Sprache');
function plainText(kind: RequestKind, code: string, data: RequestData) {
  const { locale } = data;
  const lines: Array<[string, string]> = [
    [r.reference[locale], code], [localeLabel[locale], locale], [r.name[locale], data.name], [r.company[locale], data.company],
    [r.email[locale], data.email], [r.country[locale], data.country], [r.phone[locale], data.phone],
    [copy.category[locale], data.sector ? categories[data.sector].title[locale] : ''], [copy.part[locale], data.part],
    [copy.model[locale], data.model], [copy.count[locale], data.quantity],
  ];
  const summary = lines.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`);
  const entries = data.items.map(({ id, quantity }) => `- ${byId(id)?.title[locale]} [${id}] × ${quantity}`);
  return [subject[kind][locale], '', ...summary, '', ...(entries.length ? [copy.list[locale], ...entries, ''] : []), r.message[locale], data.message].join('\n');
}

async function send(kind: RequestKind, key: string, code: string, data: RequestData) {
  if (demo) return true;
  const { RESEND_API_KEY, REQUEST_FROM, REQUEST_TO } = process.env;
  if (!RESEND_API_KEY || !REQUEST_FROM || !REQUEST_TO) return false;
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json', 'Idempotency-Key': key },
    body: JSON.stringify({ from: REQUEST_FROM, to: [REQUEST_TO], reply_to: data.email, subject: `${subject[kind][data.locale]} · ${code}`, text: plainText(kind, code, data) }),
    signal: AbortSignal.timeout(9000),
  });
  if (!response.ok) return false;
  const payload = await response.json();
  return typeof payload.id === 'string' && payload.id.length > 0;
}

export async function accept(kind: RequestKind, uuid: string, data: RequestData) {
  const key = `glgroup/${kind}/${uuid}`;
  const digest = hash(JSON.stringify(data));
  const reference = `GL-${hash(key).slice(0, 14).toUpperCase()}`;
  const now = Date.now();
  let entry = inFlight.get(key);
  if (!entry || entry.end <= now) {
    if (!prune(inFlight, now)) return { status: 'unavailable' } as const;
    entry = { digest, end: now + timeToLive,
      task: send(kind, key, reference, data).catch(() => false) };
    inFlight.set(key, entry);
  }
  if (entry.digest !== digest) return { status: 'conflict' } as const;
  if (await entry.task) return { status: 'accepted', reference } as const;
  if (inFlight.get(key) === entry) inFlight.delete(key);
  console.warn('Request delivery failed', { reference, kind });
  return { status: 'unavailable' } as const;
}

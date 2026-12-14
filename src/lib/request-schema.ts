import { z } from 'zod';
import { locales } from './i18n';

const optional = (max: number) => z.string().trim().max(max).default('');
const email = z.string().trim().max(254).email();
const plain = (min: number, max: number) => z.string().trim().min(min).max(max).regex(/^[^\r\n\u0000-\u001f\u007f]+$/u);
export const requestSchema = z.strictObject({
  locale: z.enum(locales),
  name: plain(2, 100),
  company: plain(2, 120),
  email,
  country: optional(80),
  phone: optional(40).refine((value) => !value || /^[+\p{Nd}().\s-]{5,40}$/u.test(value)),
  sector: z.enum(['', 'gaskets', 'rail', 'marine', 'automotive']).default(''),
  part: optional(100),
  model: optional(100),
  quantity: optional(5).refine((value) => !value || /^[1-9]\d{0,4}$/.test(value)),
  message: optional(3000),
  items: z.array(z.strictObject({ id: z.string().max(120).regex(/^[a-z0-9-]+$/), quantity: z.number().int().min(1).max(99999) })).max(30).default([]),
  website: optional(150),
}).superRefine((data, ctx) => {
  if (data.message.length < 10 && !data.items.length) ctx.addIssue({ code: 'custom', path: ['message'], message: 'required' });
  if (new Set(data.items.map(({ id }) => id)).size !== data.items.length) ctx.addIssue({ code: 'custom', path: ['items'], message: 'duplicate' });
});
export type RequestData = z.infer<typeof requestSchema>;

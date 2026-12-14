'use client';

import { useRef, useState, type FormEvent, type ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { copy, href, l, type Locale } from '@/lib/i18n';
import { fields, type Field, type RequestKind } from '@/lib/request-fields';
import { requestCopy as r } from '@/lib/request-copy';
import { currentQuote } from './quote-store';

type Props = { locale: Locale; kind: RequestKind; demo: boolean; allowedIds?: string[]; initialSector?: string };
const sectors = [
  ['gaskets', l('Contalık Malzemeler', 'Gasket Materials', 'Dichtungsmaterialien')],
  ['rail', l('Raylı Sistemler', 'Railway Systems', 'Schienenverkehrstechnik')],
  ['marine', l('Marin Yedek Parçaları', 'Marine Spare Parts', 'Schiffsmotorenersatzteile')],
  ['automotive', l('Otomotiv ve Ağır Vasıta', 'Automotive & Heavy-Duty', 'Automotive und Nutzfahrzeuge')],
] as const;
const isMandatory = ['name', 'company', 'email'];

export function RequestForm({ locale, kind, demo, allowedIds = [], initialSector }: Props) {
  const isQuote = kind === 'rfq';
  const [invalid, setInvalid] = useState<Field[]>([]);
  const [state, setState] = useState<'idle' | 'sending' | 'failed' | 'limited' | 'success'>('idle');
  const [refCode, setRefCode] = useState('');
  const pending = useRef(false);
  const lastRequest = useRef<{ key: string; body: string } | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    pending.current = true;
    const form = event.currentTarget;
    const formFields = Object.fromEntries(new FormData(form));
    const items = isQuote ? currentQuote(allowedIds) : [];
    const body = JSON.stringify({ locale, ...formFields, items });
    try {
      if (lastRequest.current?.body !== body) lastRequest.current = { body, key: crypto.randomUUID() };
      setInvalid([]);
      setState('sending');
      const response = await fetch(`/api/${kind}`, { method: 'POST', body, signal: AbortSignal.timeout(16000),
        headers: { 'Content-Type': 'application/json', 'Idempotency-Key': lastRequest.current.key } });
      const result = await response.json();
      if (response.ok && typeof result.reference === 'string') {
        setRefCode(result.reference);
        setState('success');
        lastRequest.current = null;
        form.reset();
        return;
      }
      if (response.status === 422 && Array.isArray(result.fields)) {
        const errors = fields.filter((field) => result.fields.includes(field));
        setInvalid(errors);
        setState(errors.length ? 'idle' : 'failed');
        requestAnimationFrame(() => {
          if (errors.length) {
            const first = form.elements.namedItem(errors[0]);
            if (first instanceof HTMLElement) first.focus();
            else form.querySelector<HTMLElement>('[data-item-error]')?.focus();
          }
        });
        return;
      }
      setState(response.status === 429 ? 'limited' : 'failed');
    } catch {
      setState('failed');
    } finally {
      pending.current = false;
    }
  }
  function issue(name: Field) {
    if (name === 'email') return r.invalidEmail[locale];
    if (name === 'message') return (isQuote ? r.invalidMessage : r.contactMessage)[locale];
    return r.invalid[locale];
  }
  function field(name: Field, label: string, input: (props: { id: string; name: string; 'aria-invalid'?: boolean; 'aria-describedby'?: string; required?: boolean }) => ReactNode) {
    const error = invalid.includes(name);
    const required = isMandatory.includes(name) || (name === 'message' && !isQuote);
    const id = `${kind}-${name}`;
    return <div className="field"><label htmlFor={id}>{label}{required ? ' *' : ` · ${r.option[locale]}`}</label>
      {input({ id, name, 'aria-invalid': error || undefined, 'aria-describedby': error ? id + '-error' : undefined, required })}
      {error && <small id={id + '-error'}>{issue(name)}</small>}
    </div>;
  }
  return <section className="request-form" aria-label={(isQuote ? r.heading : r.messageHeading)[locale]}>
    <h2>{(isQuote ? r.heading : r.messageHeading)[locale]}</h2>
    {demo && <p className="form-note">{r.demo[locale]}</p>}
    {state === 'success' ? <>
      <div className="form-success" role="status"><p>{(demo ? r.demoAccepted : r.accepted)[locale]}</p><strong>{r.reference[locale]} · {refCode}</strong></div>
      <button className="button outline" type="button" onClick={() => setState('idle')}>{copy.newRequest[locale]}</button>
    </> : <form onSubmit={submit} noValidate>
      <p className="form-note">{r.required[locale]}</p>
      <div className="honeypot" aria-hidden="true"><label htmlFor={`${kind}-website`}>Website</label><input tabIndex={-1} autoComplete="off" id={`${kind}-website`} name="website" /></div>
      <div className="form-grid">
        {field('name', r.name[locale], (props) => <input {...props} autoComplete="name" maxLength={100} />)}
        {field('company', r.company[locale], (props) => <input {...props} autoComplete="organization" maxLength={120} />)}
        {field('email', r.email[locale], (props) => <input {...props} type="email" autoComplete="email" maxLength={254} />)}
        {field('phone', r.phone[locale], (props) => <input {...props} type="tel" autoComplete="tel" maxLength={40} />)}
        {isQuote && <>
          {field('country', r.country[locale], (props) => <input {...props} autoComplete="country-name" maxLength={80} />)}
          {field('sector', copy.category[locale], (props) => <select {...props} defaultValue={sectors.some(([id]) => id === initialSector) ? initialSector : ''}>
            <option value="">—</option>{sectors.map(([id, label]) => <option key={id} value={id}>{label[locale]}</option>)}
          </select>)}
          {field('part', copy.part[locale], (props) => <input {...props} maxLength={100} />)}
          {field('model', copy.model[locale], (props) => <input {...props} maxLength={100} />)}
          {field('quantity', copy.count[locale], (props) => <input {...props} type="number" min={1} max={99999} inputMode="numeric" />)}
        </>}
      </div>
      {field('message', r.message[locale], (props) => <textarea {...props} maxLength={3000} rows={4} />)}
      {invalid.includes('items') && <div className="form-error" role="alert" tabIndex={-1} data-item-error>{r.invalidItems[locale]}</div>}
      <a className="text-link" href={href(locale, 'notice')} target="_blank" rel="noopener noreferrer">{r.legal[locale]}</a>
      {(state === 'failed' || state === 'limited') && <div role="alert" className="form-error">{(state === 'limited' ? r.limited : r.failed)[locale]}
        {' '}<a className="text-link" href={href(locale, 'contact')}>{copy.contact[locale]}</a>
      </div>}
      <div><button className="button primary" type="submit" disabled={state === 'sending'}>{(state === 'sending' ? r.sending : r.send)[locale]}<ArrowRight size={16} aria-hidden="true" /></button></div>
    </form>}
  </section>;
}

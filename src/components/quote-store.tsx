'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { Check, Plus, Trash2 } from 'lucide-react';
import { copy, href, type Locale } from '@/lib/i18n';

export type QuoteItem = { id: string; quantity: number };
const storageKey = 'gl-quote-v1';
const changed = 'gl-quote-change';
const empty = '[]';
let volatile = empty;

function snapshot() {
  try { return localStorage.getItem(storageKey) || empty; } catch { return volatile; }
}
function subscribe(listener: () => void) {
  window.addEventListener(changed, listener);
  window.addEventListener('storage', listener);
  return () => {
    window.removeEventListener(changed, listener);
    window.removeEventListener('storage', listener);
  };
}
function parse(value: string): QuoteItem[] {
  try {
    const data: unknown = JSON.parse(value);
    if (!Array.isArray(data)) return [];
    const items = new Map<string, QuoteItem>();
    for (const item of data.slice(0, 30)) {
      if (typeof item?.id === 'string' && /^[a-z0-9-]{1,120}$/.test(item.id) && Number.isInteger(item.quantity) && item.quantity >= 1 && item.quantity <= 99999)
        items.set(item.id, { id: item.id, quantity: item.quantity });
    }
    return [...items.values()];
  } catch { return []; }
}
function store(items: QuoteItem[]) {
  volatile = JSON.stringify(items);
  try { localStorage.setItem(storageKey, volatile); } catch {}
  window.dispatchEvent(new Event(changed));
}
function add(id: string) {
  const items = parse(snapshot());
  if (!items.some((item) => item.id === id) && items.length < 30) store([...items, { id, quantity: 1 }]);
}
function useQuote() {
  return parse(useSyncExternalStore(subscribe, snapshot, () => empty));
}

export function AddToQuote({ id, locale, compact = false }: { id: string; locale: Locale; compact?: boolean }) {
  const items = useQuote();
  const selected = items.some((item) => item.id === id);
  const Icon = selected ? Check : Plus;
  const label = copy[selected ? 'added' : 'add'][locale];
  return <button type="button" aria-pressed={selected} aria-label={label} title={label} disabled={!selected && items.length >= 30}
    className={compact ? 'icon-button add-compact' : 'button outline'} onClick={() => add(id)}>
    <Icon size={19} aria-hidden="true" />{!compact && label}
  </button>;
}

type Entry = { label: string; url: string };
function Quantity({ item, locale, label }: { item: QuoteItem; locale: Locale; label: string }) {
  const [value, setValue] = useState(String(item.quantity));
  const number = Number(value);
  return <input type="number" min={1} max={99999} inputMode="numeric" aria-label={`${copy.count[locale]} · ${label}`}
    value={value} onChange={(event) => {
      const next = event.target.value;
      setValue(next);
      const quantity = Number(next);
      if (Number.isInteger(quantity) && quantity >= 1 && quantity <= 99999)
        store(parse(snapshot()).map((row) => row.id === item.id ? { ...row, quantity } : row));
    }} onBlur={() => {
      if (!Number.isInteger(number) || number < 1 || number > 99999) setValue(String(item.quantity));
    }} />;
}
export function QuoteList({ locale, entries, initialId }: { locale: Locale; entries: Record<string, Entry>; initialId?: string }) {
  const items = useQuote();
  const display = items.filter((item) => Object.hasOwn(entries, item.id));
  useEffect(() => {
    const saved = parse(snapshot());
    const valid = saved.filter(({ id }) => Object.hasOwn(entries, id));
    if (saved.length !== valid.length) store(valid);
    if (initialId && Object.hasOwn(entries, initialId)) add(initialId);
  }, [initialId, entries]);
  return <section className="quote-list" aria-labelledby="quote-list-title">
    <h2 id="quote-list-title">{copy.list[locale]}</h2>
    {!display.length ? <><p>{copy.emptyList[locale]}</p><a className="text-link" href={href(locale, 'catalog')}>{copy.explore[locale]}</a></> :
      <>
        <ul>{display.map((item) => <li key={item.id}>
          <a href={entries[item.id].url}>{entries[item.id].label}</a>
          <Quantity item={item} locale={locale} label={entries[item.id].label} />
          <button className="icon-button" type="button" aria-label={`${copy.remove[locale]} · ${entries[item.id].label}`}
            onClick={() => store(parse(snapshot()).filter(({ id }) => id !== item.id))}><Trash2 size={17} aria-hidden="true" /></button>
        </li>)}</ul>
        <button type="button" className="text-link" onClick={() => store([])}>{copy.clearList[locale]}</button>
      </>}
  </section>;
}

export function currentQuote(allowed: string[]) {
  const ids = new Set(allowed);
  return parse(snapshot()).filter(({ id }) => ids.has(id));
}

'use client';

import { useRef, type ReactNode } from 'react';
import { Menu, SlidersHorizontal, X } from 'lucide-react';
import { copy, locales, languageName, type Locale, type Localized } from '@/lib/i18n';

export function LocaleSwitcher({ locale, urls }: { locale: Locale; urls: Localized<string> }) {
  return <nav className="languages" aria-label={copy.language[locale]}>
    {locales.map((lang) => <a key={lang} href={urls[lang]} hrefLang={lang} lang={lang}
      aria-label={`${lang.toUpperCase()} · ${languageName[lang]}`} aria-current={lang === locale ? 'page' : undefined}
      onClick={() => { document.cookie = `gl-locale=${lang}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol === 'https:' ? '; Secure' : ''}`; }}>{lang.toUpperCase()}</a>)}
  </nav>;
}

export function Drawer({ locale, children, kind }: { locale: Locale; children: ReactNode; kind: 'navigation' | 'filters' }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const title = kind === 'navigation' ? copy.nav[locale] : copy.filters[locale];
  const label = kind === 'navigation' ? copy.menu[locale] : title;
  return <div className={`drawer-control drawer-${kind}`}>
    <button ref={trigger} className={kind === 'navigation' ? 'icon-button' : 'button outline'} aria-label={label} aria-haspopup="dialog"
      type="button" onClick={() => dialog.current?.showModal()}>
      {kind === 'navigation' ? <Menu aria-hidden="true" /> : <><SlidersHorizontal size={17} aria-hidden="true" />{label}</>}
    </button>
    <dialog className="drawer" ref={dialog} aria-label={title} onClose={() => trigger.current?.focus()}
      onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className="drawer-inner">
        <div className="drawer-heading"><strong>{title}</strong>
          <button className="icon-button" type="button" aria-label={copy.close[locale]} onClick={() => dialog.current?.close()}><X aria-hidden="true" /></button>
        </div>
        {children}
      </div>
    </dialog>
  </div>;
}

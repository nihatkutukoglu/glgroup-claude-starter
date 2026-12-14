'use client';

import { useParams } from 'next/navigation';
import { href, isLocale, l } from '@/lib/i18n';
const title = l('Sayfa yüklenemedi.', 'The page could not load.', 'Die Seite konnte nicht geladen werden.');
const retry = l('Tekrar dene', 'Try again', 'Erneut versuchen');
const home = l('Ana sayfaya dön', 'Return home', 'Zur Startseite');
export default function RouteError({ reset }: { reset: () => void }) {
  const params = useParams<{ locale: string }>();
  const locale = isLocale(params.locale) ? params.locale : 'tr';
  return <main id="main" className="shell section">
    <h1>{title[locale]}</h1>
    <div className="action-group"><button className="button primary" onClick={reset}>{retry[locale]}</button>
      <a className="text-link" href={href(locale, 'home')}>{home[locale]}</a></div>
  </main>;
}

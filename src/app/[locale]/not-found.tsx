import { headers } from 'next/headers';
import { copy, href, isLocale, l, locales, type Localized } from '@/lib/i18n';
import { Header, Footer } from '@/components/frame';
import { ButtonLink } from '@/components/ui';

const missing = l('Bağlantıyı kontrol edin veya ürün kataloğundan devam edin.', 'Check the address or continue to the product catalogue.', 'Prüfen Sie die Adresse oder wechseln Sie zum Produktkatalog.');
export default async function NotFound() {
  const requested = (await headers()).get('x-gl-locale') || 'tr';
  const locale = isLocale(requested) ? requested : 'tr';
  const urls = Object.fromEntries(locales.map((lang) => [lang, href(lang, 'home')])) as Localized<string>;
  return <><Header locale={locale} urls={urls} current="home" />
    <main id="main" className="shell section prose">
      <h1>{copy.pageMissing[locale]}</h1><p>{missing[locale]}</p>
      <ButtonLink to={href(locale, 'catalog')} variant="primary">{copy.explore[locale]}</ButtonLink>
    </main><Footer locale={locale} /></>;
}

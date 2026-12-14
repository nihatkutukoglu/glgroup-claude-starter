import { categories, type CategoryId, type Product } from './catalog';
import { copy, href, locales, type Locale, type Localized, type PageKey } from './i18n';
import { descriptions } from '@/content/site';

export const live = process.env.SITE_MODE === 'production';
export const siteOrigin = process.env.SITE_URL || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000');

export type Route = { page: PageKey; category?: CategoryId; product?: Product };
export function routeUrl(route: Route, locale: Locale) {
  return href(locale, route.page, route.category ? categories[route.category].slug[locale] : route.product?.slug[locale]);
}
export function equivalents(route: Route) {
  return Object.fromEntries(locales.map((locale) => [locale, routeUrl(route, locale)])) as Localized<string>;
}
export function routeText(route: Route, locale: Locale) {
  const { page, category, product } = route;
  if (category) return { title: categories[category].title[locale], description: categories[category].description[locale] };
  if (product) return { title: product.title[locale], description: product.description?.[locale] ?? `${categories[product.category].title[locale]}. ${copy.confirmFit[locale]}` };
  if (page === 'home') return { title: `${copy.heroTop[locale]} ${copy.heroBottom[locale]}`, description: copy.homeLead[locale] };
  const description = page in descriptions ? descriptions[page as keyof typeof descriptions][locale] :
    { company: copy.supplyText, sectors: copy.sectorSummary, catalog: copy.catalogIntro, search: copy.catalogIntro, glx: copy.glxText }[page as 'company' | 'sectors' | 'catalog' | 'search' | 'glx']?.[locale];
  return { title: copy[page][locale], description: description ?? copy.homeLead[locale] };
}
export const openGraphLocales = { tr: 'tr_TR', en: 'en_US', de: 'de_DE' };
export const noIndexPages: PageKey[] = ['search', 'quote', 'documents', 'privacy', 'cookies', 'notice'];

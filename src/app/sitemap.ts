import type { MetadataRoute } from 'next';
import { categoryIds, products } from '@/lib/catalog';
import { locales, pages } from '@/lib/i18n';
import { live, noIndexPages, routeUrl, siteOrigin, type Route } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!live) return [];
  const routes: Route[] = [
    ...pages.filter((page) => !noIndexPages.includes(page)).map((page) => ({ page })),
    ...categoryIds.map((category) => ({ page: 'sectors' as const, category })),
    ...products.map((product) => ({ page: 'catalog' as const, product })),
  ];
  const absolute = (path: string) => new URL(path, siteOrigin).href;
  return routes.flatMap((route) => locales.map((locale) => ({
    url: absolute(routeUrl(route, locale)),
    alternates: { languages: { ...Object.fromEntries(locales.map((lang) => [lang, absolute(routeUrl(route, lang))])),
      'x-default': absolute(routeUrl(route, 'tr')) } },
  })));
}

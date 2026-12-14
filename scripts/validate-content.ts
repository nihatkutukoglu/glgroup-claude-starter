import { strict as assert } from 'node:assert';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { allProducts, bySlug, categoryIds, products } from '@/lib/catalog';
import redirects from '@/content/legacy-redirects.json';
import { media } from '@/content/site';
import { locales, pages } from '@/lib/i18n';
import { routeUrl, type Route } from '@/lib/seo';

const unique = (values: string[], label: string) => assert.equal(new Set(values).size, values.length, `Duplicate ${label}`);
unique(allProducts.map((product) => product.id), 'product ID');
for (const locale of locales) unique(allProducts.map((product) => product.slug[locale]), `${locale} slug`);
for (const product of allProducts) {
  for (const locale of locales) {
    assert(product.title[locale].trim(), `Missing ${locale} title for ${product.id}`);
    if (products.includes(product)) assert.equal(bySlug(locale, product.slug[locale])?.id, product.id);
  }
  for (const image of product.images) assert(existsSync(resolve('public', image.src.slice(1))), image.src);
  for (const document of product.documents) assert(existsSync(resolve('public', document.url.slice(1))), document.url);
}
for (const image of Object.values(media)) assert(existsSync(resolve('public', image.src.slice(1))), image.src);
const routes: Route[] = [
  ...pages.map((page) => ({ page })),
  ...categoryIds.map((category) => ({ page: 'sectors' as const, category })),
  ...allProducts.map((product) => ({ page: 'catalog' as const, product })),
];
const paths = locales.flatMap((locale) => routes.map((route) => routeUrl(route, locale)));
unique(paths, 'canonical route');
for (const [old, to] of Object.entries(redirects)) {
  const clean = to.split(/[?#]/)[0];
  assert(paths.includes(clean), `Unknown redirect target ${clean}`);
  assert(!paths.includes(old) && !Object.hasOwn(redirects, clean), `Redirect collision or chain at ${old}`);
}
console.log(`${allProducts.length} products · ${paths.length} localized routes · ${Object.keys(redirects).length} legacy redirects`);

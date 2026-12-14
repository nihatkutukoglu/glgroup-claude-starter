import { strict as assert } from 'node:assert';
import redirects from '@/content/legacy-redirects.json';
import { locales, pages } from '@/lib/i18n';
import { categoryIds, products } from '@/lib/catalog';
import { routeUrl, type Route } from '@/lib/seo';

const base = process.env.TEST_BASE_URL || 'http://localhost:3000';
const routes: Route[] = [
  ...pages.map((page) => ({ page })),
  ...categoryIds.map((category) => ({ page: 'sectors' as const, category })),
  ...products.map((product) => ({ page: 'catalog' as const, product })),
];
const paths = locales.flatMap((locale) => routes.map((route) => routeUrl(route, locale)));
const links = new Set<string>();

async function batch<T>(items: T[], fn: (item: T) => Promise<void>) {
  for (let offset = 0; offset < items.length; offset += 8) await Promise.all(items.slice(offset, offset + 8).map(fn));
}
async function main() {
  await batch(paths, async (path) => {
    const response = await fetch(new URL(path, base), { redirect: 'manual' });
    assert.equal(response.status, 200, path);
    const html = await response.text();
    for (const link of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
      if (!link[1].startsWith('/') || link[1].startsWith('//')) continue;
      const url = new URL(link[1].replaceAll('&amp;', '&'), base);
      if (!paths.includes(url.pathname) || (url.search && !url.searchParams.has('from')))
        links.add(url.pathname + url.search);
    }
  });
  await batch([...links], async (path) => {
    const response = await fetch(new URL(path, base), { redirect: 'follow' });
    await response.body?.cancel();
    assert.equal(response.status, 200, path);
  });
  await batch(Object.entries(redirects), async ([old, target]) => {
    const response = await fetch(new URL(old, base), { redirect: 'manual' });
    await response.body?.cancel();
    assert.equal(response.status, 301, old);
    const actual = new URL(response.headers.get('location') || '', base);
    assert.equal(actual.pathname + actual.search + actual.hash, target, old);
  });
  console.log(`${paths.length} rendered routes · ${links.size} distinct additional links · ${Object.keys(redirects).length} redirect responses`);
}
main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });

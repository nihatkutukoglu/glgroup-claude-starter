import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { byId, findProducts, normalize, pageSize, products, productSchema } from '@/lib/catalog';
import { href, isLocale, locales } from '@/lib/i18n';
import { requestSchema } from '@/lib/request-schema';
import { equivalents } from '@/lib/seo';

test('normalizes Turkish dotted and dotless I, German text, and part separators', () => {
  assert.equal(normalize('İ/I/ı/i ÄÖÜ Straße A-12'), 'i i i i aou strasse a 12');
});

test('searches localized names, models and brand labels without ignoring category', () => {
  assert(findProducts('de', { q: 'Wartsila' }).matches.every((item) => item.brands.includes('Wärtsilä')));
  assert(findProducts('tr', { q: 'piston', category: ['marine', 'automotive'] }).matches.length >= 2);
  assert(findProducts('en', { q: 'MTU', category: 'rail', brand: 'MTU' }).matches.some((item) => item.id === 'silindir-gomlegi-mtu-lokomotif'));
  assert.equal(findProducts('de', { q: '😀🚋', brand: 'n/a' }).matches.length, 0);
});

test('clamps page ranges and preserves result count across pages', () => {
  const first = findProducts('en', {});
  const last = findProducts('en', { page: '99999' });
  assert.equal(first.matches.length, products.length);
  assert.equal(first.visible.length, pageSize);
  assert.equal(last.page, last.pageCount);
  assert.equal(last.pageCount, Math.ceil(products.length / pageSize));
  assert.equal(findProducts('en', { page: '-5e12' }).page, 1);
});

test('maps the same product to each locale, including the recovered Mahle entry', () => {
  const product = byId('piston-mahle-marin');
  assert(product);
  const urls = equivalents({ page: 'catalog', product });
  for (const locale of locales) assert.equal(urls[locale], href(locale, 'catalog', product.slug[locale]));
  assert(!isLocale('fr'));
});

test('product schema accepts confined images and rejects external and malformed assets', () => {
  const product = byId('piston-marin')!;
  assert(productSchema.safeParse(product).success);
  assert(!productSchema.safeParse({ ...product, images: [{ ...product.images[0], src: 'https://example.test/a.webp' }] }).success);
});

const form = { locale: 'tr', name: 'İlkay Öztürk', company: 'Örnek İhracat GmbH', email: 'demo@example.test', message: 'Ürün teknik bilgisi talebi.' };
test('validates Unicode identity, minimum text, uniqueness, quantity and optional phone', () => {
  assert(requestSchema.safeParse({ ...form, phone: '+90 (555) 555 00 00' }).success);
  assert(!requestSchema.safeParse({ ...form, message: 'kısa' }).success);
  assert(!requestSchema.safeParse({ ...form, phone: 'call me' }).success);
  assert(!requestSchema.safeParse({ ...form, quantity: '-1' }).success);
  assert(!requestSchema.safeParse({ ...form, name: 'Ada\nFrom: x' }).success);
  assert(!requestSchema.safeParse({ ...form, message: 'a'.repeat(3001) }).success);
  const item = { id: 'piston-marin', quantity: 2 };
  assert(requestSchema.safeParse({ ...form, message: '', items: [item] }).success);
  assert(!requestSchema.safeParse({ ...form, items: [item, item] }).success);
  assert(!requestSchema.safeParse({ ...form, to: 'other@example.test' }).success);
});

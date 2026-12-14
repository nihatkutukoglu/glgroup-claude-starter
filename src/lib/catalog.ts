import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { z } from 'zod';
import raw from '@/content/products.json';
import { href, l, type Locale } from './i18n';

export const categoryIds = ['gaskets', 'rail', 'marine', 'automotive'] as const;
export type CategoryId = (typeof categoryIds)[number];

export const categories = {
  gaskets: {
    slug: l('contalik-malzemeler', 'gasket-materials', 'dichtungsmaterialien'),
    title: l('Contalık Malzemeler', 'Gasket Materials', 'Dichtungsmaterialien'),
    description: l('Conta üretimi için kaplamalı çelik, yumuşak malzeme ve mantar esaslı levha ve rulolar.', 'Coated steel, soft materials and cork sheets and rolls for gasket manufacture.', 'Beschichtete Stähle, Weichstoffe und Kork als Platten oder Rollen für die Dichtungsherstellung.'),
  },
  rail: {
    slug: l('rayli-sistemler', 'railway-systems', 'schienenverkehrstechnik'),
    title: l('Raylı Sistemler', 'Railway Systems', 'Schienenverkehrstechnik'),
    description: l('Lokomotifler için motor, yakıt sistemi, elektrik ve mekanik parça grupları.', 'Engine, fuel system, electrical and mechanical parts for locomotives.', 'Motor-, Kraftstoffsystem-, Elektro- und Mechanikteile für Lokomotiven.'),
  },
  marine: {
    slug: l('marin', 'marine-spare-parts', 'schiffsmotorenersatzteile'),
    title: l('Marin Yedek Parçaları', 'Marine Spare Parts', 'Schiffsmotorenersatzteile'),
    description: l('Marin motorlarına yönelik silindir bileşenleri, supaplar, filtreler ve yardımcı parçalar.', 'Cylinder components, valves, filters and supporting parts for marine engines.', 'Zylinderkomponenten, Ventile, Filter und weitere Teile für Schiffsmotoren.'),
  },
  automotive: {
    slug: l('otomotiv-agir-vasita', 'automotive-heavy-duty', 'automotive-nutzfahrzeuge'),
    title: l('Otomotiv ve Ağır Vasıta', 'Automotive & Heavy-Duty', 'Automotive und Nutzfahrzeuge'),
    description: l('Otomobil, tır, traktör ve otobüsler için motor, filtreleme ve sızdırmazlık parça grupları.', 'Engine, filtration and sealing parts for cars, trucks, tractors and buses.', 'Motor-, Filter- und Dichtungsteile für Pkw, Lkw, Traktoren und Busse.'),
  },
};

export const families = {
  valvetrain: l('Supap grubu', 'Valve train', 'Ventiltrieb'),
  engine: l('Motor parçaları', 'Engine parts', 'Motorenteile'),
  filtration: l('Filtreleme', 'Filtration', 'Filtertechnik'),
  sealing: l('Sızdırmazlık', 'Sealing', 'Dichtungstechnik'),
  other: l('Yardımcı parçalar ve sarf', 'Supporting parts and consumables', 'Zubehör und Verbrauchsmaterial'),
  mechanical: l('Mekanik parçalar', 'Mechanical parts', 'Mechanische Teile'),
  electrical: l('Elektrik parçaları', 'Electrical parts', 'Elektrische Teile'),
  temperature: l('Sıcaklık kontrolü', 'Temperature control', 'Temperaturregelung'),
  fuel: l('Yakıt sistemi', 'Fuel system', 'Kraftstoffsystem'),
  sheet: l('Levha malzemeleri', 'Sheet materials', 'Plattenmaterialien'),
  coated: l('Kaplamalı malzemeler', 'Coated materials', 'Beschichtete Materialien'),
  coil: l('Rulo malzemeleri', 'Coil materials', 'Rollenmaterialien'),
};

const slugSchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const localized = <T extends z.ZodType>(field: T) => z.object({ tr: field, en: field, de: field });
const localMedia = z.string().regex(/^\/media\/[a-z0-9][a-z0-9/-]*\.(?:webp|jpg|jpeg|avif|png)$/);
export const productSchema = z.object({
  id: slugSchema, slug: localized(slugSchema), title: localized(z.string().min(2)),
  category: z.enum(categoryIds), family: z.enum(Object.keys(families) as [keyof typeof families, ...(keyof typeof families)[]]),
  brands: z.array(z.string()), models: z.array(z.string()), partNumbers: z.array(z.string()), oemReferences: z.array(z.string()),
  description: localized(z.string()).nullable(),
  attributes: z.array(z.object({ label: localized(z.string()), value: localized(z.string()), unit: z.string().optional() })),
  images: z.array(z.object({ src: localMedia, alt: localized(z.string()), width: z.number().int().positive(), height: z.number().int().positive() })),
  documents: z.array(z.object({ url: z.string().regex(/^\/documents\/[a-z0-9][a-z0-9/-]*\.pdf$/), title: localized(z.string()), locale: z.enum(['tr','en','de']).optional(), size: z.string() })),
  status: z.enum(['published', 'review', 'draft', 'archived']), featured: z.boolean(),
});
export type Product = z.infer<typeof productSchema>;
function localAssetExists(url: string) {
  return existsSync(resolve(process.cwd(), 'public', url.slice(1)));
}

export const allProducts = productSchema.array().parse(raw).map((product) => ({
  ...product,
  images: product.images.filter(({ src }) => localAssetExists(src)),
  documents: product.documents.filter(({ url }) => localAssetExists(url)),
}));
export const publicMode = process.env.SITE_MODE === 'production';
export const products = allProducts.filter(({ status }) => status === 'published' || (!publicMode && status === 'review'));
export const byId = (id: string) => products.find((product) => product.id === id);
export const bySlug = (locale: Locale, slug: string) => products.find((product) => product.slug[locale] === slug);
export const sectorHref = (locale: Locale, id: CategoryId) => href(locale, 'sectors', categories[id].slug[locale]);
export const productHref = (locale: Locale, product: Product) => href(locale, 'catalog', product.slug[locale]);
export const pageSize = 12;

export function normalize(value: string) {
  return value.normalize('NFKD').toLowerCase().replace(/ı/g, 'i').replace(/ß/g, 'ss')
    .replace(/\p{Mark}/gu, '').replace(/[^a-z0-9]+/g, ' ').trim();
}

export type SearchParams = Record<string, string | string[] | undefined>;
export function queryValues(params: SearchParams, name: string) {
  const value = params[name];
  return Array.isArray(value) ? value : value ? [value] : [];
}
export function findProducts(locale: Locale, params: SearchParams) {
  const q = queryValues(params, 'q')[0]?.trim().slice(0, 120) ?? '';
  const category = categoryIds.filter((id) => queryValues(params, 'category').includes(id));
  const available = products.filter((product) => !category.length || category.includes(product.category));
  const allowedBrands = [...new Set(available.flatMap((product) => product.brands))].sort(new Intl.Collator(locale).compare);
  const allowedFamilies = [...new Set(available.map((product) => product.family))].sort((a, b) => families[a][locale].localeCompare(families[b][locale], locale));
  const brand = allowedBrands.filter((value) => queryValues(params, 'brand').includes(value));
  const family = allowedFamilies.filter((value) => queryValues(params, 'family').includes(value));
  const tokens = normalize(q).split(' ').filter(Boolean);
  const matches = available.filter((product) => {
    if (brand.length && !product.brands.some((value) => brand.includes(value))) return false;
    if (family.length && !family.includes(product.family)) return false;
    const codes = [...product.partNumbers, ...product.oemReferences, ...product.models];
    const searchable = normalize([
      ...Object.values(product.title), ...Object.values(families[product.family]), ...product.brands,
      ...codes, ...codes.map((value) => normalize(value).replaceAll(' ', '')),
    ].join(' '));
    return (!q || tokens.length > 0) && (tokens.every((value) => searchable.includes(value)) ||
      (tokens.length > 0 && codes.some((value) => normalize(value).replaceAll(' ', '').includes(tokens.join('')))));
  });
  const pageCount = Math.max(1, Math.ceil(matches.length / pageSize));
  const parsedPage = queryValues(params, 'page')[0] ?? '1';
  const page = /^\d{1,8}$/.test(parsedPage) ? Math.min(pageCount, Math.max(1, Number(parsedPage))) : 1;
  return { q, category, brand, family, allowedBrands, allowedFamilies, matches, page, pageCount, visible: matches.slice((page - 1) * pageSize, page * pageSize) };
}

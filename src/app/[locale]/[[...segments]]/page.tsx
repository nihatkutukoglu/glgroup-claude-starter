import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { bySlug, categories, categoryIds, products, queryValues, type SearchParams } from '@/lib/catalog';
import { copy, href, isLocale, locales, pages, resolvePage, type Locale } from '@/lib/i18n';
import { equivalents, live, noIndexPages, openGraphLocales, routeText, routeUrl, siteOrigin, type Route } from '@/lib/seo';
import { company, media } from '@/content/site';
import { Footer, Header } from '@/components/frame';
import { Catalog } from '@/components/catalog';
import { ContentPage, ProductPage, SectorPage } from '@/components/content-pages';
import { Home } from '@/components/home';
import { NavigationBehavior } from '@/components/nav-behavior';

interface Props {
  params: Promise<{ locale: string; segments?: string[] }>;
  searchParams: Promise<SearchParams>;
}
function resolve(locale: Locale, segments: string[]): Route | undefined {
  const page = resolvePage(locale, segments.join('/'));
  if (page) return { page };
  if (segments.length !== 2) return undefined;
  const [section, slug] = segments;
  const root = resolvePage(locale, section);
  if (root === 'sectors') {
    const category = categoryIds.find((id) => categories[id].slug[locale] === slug);
    if (category) return { page: root, category };
  }
  if (root === 'catalog') {
    const product = bySlug(locale, slug);
    if (product) return { page: root, product };
  }
}

export function generateStaticParams({ params }: { params: { locale: string } }) {
  const { locale } = params;
  if (!isLocale(locale)) return [];
  const paths = [...pages.map((page) => routeUrl({ page }, locale)),
    ...categoryIds.map((category) => routeUrl({ page: 'sectors', category }, locale)),
    ...products.map((product) => routeUrl({ page: 'catalog', product }, locale))];
  return paths.map((path) => ({ segments: path.split('/').slice(2) }));
}
export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { locale, segments = [] } = await params;
  if (!isLocale(locale)) return { robots: { index: false, follow: false } };
  const route = resolve(locale, segments);
  if (!route) return { title: copy.pageMissing[locale], robots: { index: false, follow: false } };
  const { title, description } = routeText(route, locale);
  const urls = equivalents(route);
  const query = route.page === 'catalog' && !route.product && Object.keys(await searchParams).length > 0;
  const indexable = live && !query && !noIndexPages.includes(route.page);
  const image = route.product?.images[0] ?? (route.category ? media[route.category] : media.hero);
  const name = `${title} | GL Group`;
  return {
    metadataBase: new URL(siteOrigin),
    title: name,
    description,
    alternates: { canonical: urls[locale], languages: { ...urls, 'x-default': urls.tr } },
    openGraph: { type: 'website', title: name, description, url: urls[locale], siteName: 'GL Group', locale: openGraphLocales[locale],
      alternateLocale: locales.filter((lang) => lang !== locale).map((lang) => openGraphLocales[lang]),
      images: image ? [{ url: image.src, width: image.width, height: image.height, alt: title }] : [] },
    robots: { index: indexable, follow: live },
  };
}
function StructuredData({ locale, route }: { locale: Locale; route: Route }) {
  const absolute = (path: string) => new URL(path, siteOrigin).href;
  const url = absolute(routeUrl(route, locale));
  const { title, description } = routeText(route, locale);
  const graph: object[] = [];
  if (route.page === 'home') graph.push({ '@type': 'Organization', '@id': absolute('/#organization'), name: company.name, alternateName: 'GL Group',
    url, email: company.email, telephone: company.phone, ...(media.logo ? { logo: absolute(media.logo.src) } : {}),
    address: { '@type': 'PostalAddress', addressLocality: 'İzmir', addressCountry: 'TR', streetAddress: company.office } });
  else {
    const trail = [{ name: copy.home[locale], item: absolute(href(locale, 'home')) }];
    if (route.product || route.category) trail.push({ name: copy[route.page][locale], item: absolute(href(locale, route.page)) });
    trail.push({ name: title, item: url });
    graph.push({ '@type': 'BreadcrumbList', itemListElement: trail.map((item, i) => ({ '@type': 'ListItem', position: i + 1, ...item })) });
  }
  if (route.product) graph.push({ '@type': 'Product', name: title, description, url, category: categories[route.product.category].title[locale],
    ...(route.product.images.length ? { image: route.product.images.map(({ src }) => absolute(src)) } : {}) });
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c') }} />;
}

export default async function SitePage({ params, searchParams }: Props) {
  const { locale, segments = [] } = await params;
  if (!isLocale(locale)) notFound();
  const route = resolve(locale, segments);
  if (!route) notFound();
  const { category, product, page } = route;
  const needsQuery = product || page === 'catalog' || page === 'search' || page === 'quote';
  const queries = needsQuery ? await searchParams : {};
  const query = new URLSearchParams();
  for (const [k, value] of Object.entries(queries)) {
    if (['q', 'category', 'family', 'brand', 'page', 'item', 'sector', 'from'].includes(k))
      for (const item of Array.isArray(value) ? value : [value]) if (item && item.length <= 1000) query.append(k, item);
  }
  const urls = equivalents(route);
  if (query.size) for (const lang of locales) urls[lang] += `?${query.toString()}`;
  let body;
  if (category) body = <SectorPage locale={locale} id={category} />;
  else if (product) body = <ProductPage locale={locale} product={product} from={queryValues(queries, 'from')[0]} />;
  else if (page === 'home') body = <Home locale={locale} />;
  else if (page === 'catalog' || page === 'search') body = <Catalog locale={locale} params={queries} page={page} />;
  else body = <ContentPage locale={locale} page={page} item={queryValues(queries, 'item')[0]} sector={queryValues(queries, 'sector')[0]} />;
  return <>
    <Header locale={locale} urls={urls} current={page} />
    <main id="main">{body}</main>
    <Footer locale={locale} />
    <StructuredData locale={locale} route={route} />
    <NavigationBehavior />
  </>;
}

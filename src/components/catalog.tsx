import Image from 'next/image';
import { ArrowRight, Box, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { categoryIds, categories, families, findProducts, productHref, type Product, type SearchParams } from '@/lib/catalog';
import { copy, href, type Locale, type PageKey } from '@/lib/i18n';
import { AddToQuote } from './quote-store';
import { Drawer } from './site-nav';
import { PageIntro, SectorIcon, TextLink } from './ui';

export function SearchBox({ locale, value = '', route = 'catalog' }: { locale: Locale; value?: string; route?: 'catalog' | 'search' }) {
  return <form action={href(locale, route)} className="search-box" role="search">
    <Search size={20} aria-hidden="true" />
    <input type="search" name="q" aria-label={copy.searchProduct[locale]} placeholder={copy.searchHint[locale]} maxLength={120} defaultValue={value} />
    <button className="button primary" type="submit">{copy.search[locale]}<ArrowRight size={16} aria-hidden="true" /></button>
  </form>;
}

export function ProductCard({ locale, product, from, priority = false }: { locale: Locale; product: Product; from?: string; priority?: boolean }) {
  const to = productHref(locale, product) + (from ? `?from=${encodeURIComponent(from)}` : '');
  const image = product.images[0];
  return <article className="product-card">
    {image && <a className="card-image" href={to} tabIndex={-1} aria-hidden="true"><Image fill preload={priority} src={image.src} alt="" sizes="(max-width: 430px) 90vw, (max-width: 720px) 46vw, (max-width: 1000px) 32vw, 22vw" /></a>}
    <div className="product-card-content">
      <span className="product-category"><SectorIcon id={product.category} size={15} />{categories[product.category].title[locale]}</span>
      <h3><a href={to}>{product.title[locale]}</a></h3>
      <div className="card-actions"><TextLink to={to}>{copy.details[locale]}</TextLink><AddToQuote id={product.id} locale={locale} compact /></div>
    </div>
  </article>;
}

type Options = ReturnType<typeof findProducts>;
function FilterFields({ locale, filters }: { locale: Locale; filters: Options }) {
  return <>
    <fieldset><legend>{copy.category[locale]}</legend>{categoryIds.map((id) => <label key={id} className="check-row">
      <input type="checkbox" name="category" value={id} defaultChecked={filters.category.includes(id)} />{categories[id].title[locale]}
    </label>)}</fieldset>
    {!!filters.allowedFamilies.length && <label className="select-label">{copy.family[locale]}
      <select name="family" defaultValue={filters.family[0] || ''}><option value="">{copy.every[locale]}</option>
        {filters.allowedFamilies.map((family) => <option key={family} value={family}>{families[family][locale]}</option>)}
      </select>
    </label>}
    {!!filters.allowedBrands.length && <label className="select-label">{copy.brand[locale]}
      <select name="brand" defaultValue={filters.brand[0] || ''}><option value="">{copy.every[locale]}</option>
        {filters.allowedBrands.map((brand) => <option key={brand}>{brand}</option>)}
      </select>
    </label>}
  </>;
}
function filterUrl(filters: Options, page?: number) {
  const params = new URLSearchParams();
  if (filters.q) params.set('q', filters.q);
  filters.category.forEach((id) => params.append('category', id));
  filters.family.forEach((id) => params.append('family', id));
  filters.brand.forEach((id) => params.append('brand', id));
  if (page && page > 1) params.set('page', String(page));
  return params.toString();
}
function Pagination({ locale, path, filters }: { locale: Locale; path: string; filters: Options }) {
  if (filters.pageCount < 2) return null;
  const url = (page: number) => `${path}?${filterUrl(filters, page)}`;
  return <nav className="pagination" aria-label={copy.pagination[locale]}>
    {filters.page > 1 && <a href={url(filters.page - 1)} aria-label={copy.previous[locale]} rel="prev"><ChevronLeft size={20} aria-hidden="true" /></a>}
    {Array.from({ length: filters.pageCount }, (_, i) => i + 1).map((page) => <a key={page} href={url(page)}
      aria-current={filters.page === page ? 'page' : undefined}>{page}</a>)}
    {filters.page < filters.pageCount && <a href={url(filters.page + 1)} aria-label={copy.forward[locale]} rel="next"><ChevronRight size={20} aria-hidden="true" /></a>}
  </nav>;
}

export function Catalog({ locale, params, page }: { locale: Locale; params: SearchParams; page: 'catalog' | 'search' }) {
  const filters = findProducts(locale, params);
  const path = href(locale, page);
  const active = [
    ...filters.category.map((id) => ({ label: categories[id].title[locale], url: filterUrl({ ...filters, category: filters.category.filter((value) => value !== id) }) })),
    ...filters.family.map((id) => ({ label: families[id][locale], url: filterUrl({ ...filters, family: filters.family.filter((value) => value !== id) }) })),
    ...filters.brand.map((id) => ({ label: id, url: filterUrl({ ...filters, brand: filters.brand.filter((value) => value !== id) }) })),
  ];
  const productFrom = `${page === 'search' ? 's' : 'c'}:${filterUrl(filters, filters.page)}`;
  const hiddenFilters = <>
    {filters.category.map((id) => <input key={id} type="hidden" name="category" value={id} />)}
    {filters.family.map((id) => <input key={id} type="hidden" name="family" value={id} />)}
    {filters.brand.map((brand) => <input key={brand} type="hidden" name="brand" value={brand} />)}
  </>;
  const filterForm = <form className="filter-form" action={path}>
    {filters.q && <input type="hidden" name="q" value={filters.q} />}
    <FilterFields locale={locale} filters={filters} />
    <button type="submit" className="button primary">{copy.apply[locale]}</button>
    <a className="text-link" href={path}>{copy.reset[locale]}</a>
  </form>;
  return <>
    <PageIntro locale={locale} title={page === 'search' ? copy.searchProduct[locale] : copy.catalog[locale]} intro={copy.catalogIntro[locale]} />
    <section className="shell section catalog-layout">
      <aside className="catalog-sidebar"><h2>{copy.filters[locale]}</h2>{filterForm}</aside>
      <div className="catalog-content">
        <form action={path} className="search-box" role="search">
          {hiddenFilters}<Search size={20} aria-hidden="true" />
          <input type="search" name="q" aria-label={copy.searchProduct[locale]} placeholder={copy.searchHint[locale]} maxLength={120} defaultValue={filters.q} />
          <button className="button primary" type="submit">{copy.search[locale]}</button>
        </form>
        <div className="result-bar"><h2>{new Intl.NumberFormat(locale).format(filters.matches.length)} {copy.result[locale]}</h2>
          <Drawer locale={locale} kind="filters">{filterForm}</Drawer>
        </div>
        {!!active.length && <div className="active-filters">{active.map(({ label, url }) => <a key={label} href={url ? `${path}?${url}` : path} aria-label={`${copy.remove[locale]} · ${label}`}>{label} ×</a>)}</div>}
        {filters.visible.length ? <div className="product-grid">{filters.visible.map((product, index) => <ProductCard key={product.id} locale={locale} product={product} from={productFrom} priority={index === 0} />)}</div> :
          <div className="empty-state"><Box size={32} strokeWidth={1.4} aria-hidden="true" /><h2>{copy.empty[locale]}</h2><p>{copy.emptyHint[locale]}</p>
            <TextLink to={path}>{copy.reset[locale]}</TextLink><TextLink to={href(locale, 'quote')}>{copy.request[locale]}</TextLink></div>}
        <Pagination locale={locale} path={path} filters={filters} />
      </div>
    </section>
  </>;
}

export function backToCatalog(locale: Locale, from: string | undefined) {
  const page: PageKey = from?.startsWith('s:') ? 'search' : 'catalog';
  const query = from?.match(/^[cs]:([^#]{0,1000})$/)?.[1];
  const params = query ? new URLSearchParams(query) : new URLSearchParams();
  const sanitized = new URLSearchParams([...params].filter(([name]) => ['q', 'category', 'family', 'brand', 'page'].includes(name)));
  return href(locale, page) + (sanitized.size ? `?${sanitized}` : '');
}

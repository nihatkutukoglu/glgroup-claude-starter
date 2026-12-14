import Image from 'next/image';
import { Box, Building2, MapPin, Warehouse } from 'lucide-react';
import { company, descriptions, media } from '@/content/site';
import { categories, families, productHref, products, sectorHref, type CategoryId, type Product } from '@/lib/catalog';
import { copy, href, l, type Locale, type PageKey } from '@/lib/i18n';
import { backToCatalog, ProductCard } from './catalog';
import { SectorGrid } from './home';
import { Gallery } from './gallery';
import { AddToQuote, QuoteList } from './quote-store';
import { RequestForm } from './request-form';
import { Breadcrumb, ButtonLink, Closing, PageIntro, SectorIcon, SectorVisual, TextLink } from './ui';

export function SectorPage({ locale, id }: { locale: Locale; id: CategoryId }) {
  const category = categories[id];
  const items = products.filter((product) => product.category === id);
  const groups = [...new Set(items.map((product) => product.family))];
  const browse = `${href(locale, 'catalog')}?category=${id}`;
  return <>
    <div className="page-intro"><div className="shell">
      <Breadcrumb locale={locale} items={[{ label: copy.sectors[locale], to: href(locale, 'sectors') }, { label: category.title[locale] }]} />
      <div className="sector-page">
        <div><h1>{category.title[locale]}</h1><p>{category.description[locale]}</p><div className="action-group">
          <ButtonLink to={browse} variant="primary">{copy.explore[locale]}</ButtonLink><ButtonLink to={`${href(locale, 'quote')}?sector=${id}`} variant="outline">{copy.request[locale]}</ButtonLink>
        </div></div>
        <SectorVisual id={id} locale={locale} large />
      </div>
    </div></div>
    <section className="shell section">
      {!!groups.length && <div className="family-list"><h2>{copy.family[locale]}</h2><div>
        {groups.map((family) => <TextLink key={family} to={`${browse}&family=${family}`}>{families[family][locale]}</TextLink>)}
      </div></div>}
      <div className="section-heading"><div><h2>{copy.catalog[locale]}</h2><p>{copy.confirmFit[locale]}</p></div><TextLink to={browse}>{copy.allProducts[locale]}</TextLink></div>
      <div className="featured-list">{items.slice(0, 8).map((product) => <ProductCard key={product.id} product={product} locale={locale} />)}</div>
    </section>
    <Closing locale={locale} />
  </>;
}

export function ProductPage({ locale, product, from }: { locale: Locale; product: Product; from?: string }) {
  const category = categories[product.category];
  const items = products.filter((item) => item.id !== product.id && item.category === product.category);
  const similar = [...items.filter(({ family }) => product.family === family), ...items.filter(({ family }) => product.family !== family)].slice(0, 4);
  const docs = product.documents.filter((doc) => !doc.locale || doc.locale === locale);
  const facts = [
    { label: copy.category[locale], value: category.title[locale] },
    { label: copy.family[locale], value: families[product.family][locale] },
    ...product.brands.map((brand) => ({ label: copy.brand[locale], value: brand })),
    ...product.models.map((model) => ({ label: copy.model[locale], value: model })),
    ...[...product.partNumbers, ...product.oemReferences].map((number) => ({ label: copy.part[locale], value: number })),
    ...product.attributes.map(({ label, value, unit }) => ({ label: label[locale], value: `${value[locale]}${unit ? ' ' + unit : ''}` })),
  ];
  return <div className="shell detail-page">
    <Breadcrumb locale={locale} items={[{ label: copy.catalog[locale], to: backToCatalog(locale, from) }, { label: product.title[locale] }]} />
    <section className="detail-grid">
      {product.images.length > 0 ? <Gallery locale={locale} images={product.images} /> :
        <div className="product-placeholder"><Box size={84} strokeWidth={1} aria-hidden="true" /><span>{copy.noImage[locale]}</span></div>}
      <div className="detail-copy">
        <a className="product-category" href={sectorHref(locale, product.category)}><SectorIcon id={product.category} size={18} />{category.title[locale]}</a>
        <h1>{product.title[locale]}</h1>
        {product.description && <p>{product.description[locale]}</p>}
        <p>{copy.confirmFit[locale]}</p>
        <div className="action-group"><ButtonLink to={`${href(locale, 'quote')}?item=${product.id}&sector=${product.category}`} variant="primary">{copy.request[locale]}</ButtonLink>
          <AddToQuote id={product.id} locale={locale} /></div>
        <TextLink to={backToCatalog(locale, from)}>{copy.backCatalog[locale]}</TextLink>
      </div>
    </section>
    <section className="section detail-specs">
      <h2>{copy.technical[locale]}</h2>
      <dl>{facts.map((fact, index) => <div key={index}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>
      {!!docs.length && <><h2>{copy.documents[locale]}</h2>{docs.map((doc) => <a className="text-link" key={doc.url} href={doc.url} download>{doc.title[locale]} · PDF · {doc.size}</a>)}</>}
    </section>
    {!!similar.length && <section className="section related"><h2>{copy.related[locale]}</h2><div className="featured-list">
      {similar.map((item) => <ProductCard key={item.id} product={item} locale={locale} />)}
    </div></section>}
  </div>;
}

const mission = l('Rekabetçi teklifler, planlanan teslim süreleri ve satış sonrası destekle güvenilir bir tedarik ortağı olmak.', 'Be a reliable sourcing partner by offering competitive terms, working towards agreed delivery dates and providing after-sales support.', 'Ein verlässlicher Beschaffungspartner sein, mit wettbewerbsfähigen Angeboten, angestrebter Termintreue und Unterstützung nach dem Kauf.');
const vision = l('Sürekli gelişerek iş ortaklarıyla uzun vadeli, sürdürülebilir büyüme sağlamak.', 'Keep improving and pursue long-term, sustainable growth with our business partners.', 'Sich kontinuierlich verbessern und gemeinsam mit Geschäftspartnern langfristig und nachhaltig wachsen.');
const story = [
  ['2010', l('Tedarik faaliyetlerinin İzmir’de başlaması', 'Sourcing operations begin in İzmir', 'Beginn der Beschaffungstätigkeit in İzmir')],
  ['2016', l('GL Group’un limited şirket olarak yapılanması', 'GL Group is incorporated as a limited company', 'Gründung von GL Group als Gesellschaft mit beschränkter Haftung')],
  ['2019', l('GLX Engine Parts adıyla ürün sunumunun başlaması', 'Products are introduced under the GLX Engine Parts name', 'Einführung von Produkten unter dem Namen GLX Engine Parts')],
] as const;
const objective = l('Misyon', 'Mission', 'Mission');
const outlook = l('Vizyon', 'Vision', 'Vision');

function CompanyPage({ locale, page }: { locale: Locale; page: 'company' | 'about' | 'quality' }) {
  const isCompany = page === 'company';
  return <>
    <PageIntro locale={locale} title={copy[page][locale]} intro={isCompany ? copy.supplyText[locale] : descriptions[page][locale]}
      parents={isCompany ? [] : [{ label: copy.company[locale], to: href(locale, 'company') }]} />
    <section className="shell section prose">
      {page === 'about' && <ol className="timeline">{story.map(([year, title]) => <li key={year}><strong>{year}</strong><p>{title[locale]}</p></li>)}</ol>}
      {isCompany && <>
        <div id="misyon"><h2>{objective[locale]}</h2><p>{mission[locale]}</p></div>
        <div id="vizyon"><h2>{outlook[locale]}</h2><p>{vision[locale]}</p></div>
      </>}
      {page === 'quality' && <p>{copy.confirmFit[locale]}</p>}
      <div className="action-group">
        {page !== 'about' && <TextLink to={href(locale, 'about')}>{copy.about[locale]}</TextLink>}
        {page !== 'quality' && <TextLink to={href(locale, 'quality')}>{copy.quality[locale]}</TextLink>}
        <TextLink to={href(locale, 'glx')}>{copy.glx[locale]}</TextLink>
      </div>
    </section>
  </>;
}
const headOffice = l('Merkez', 'Head office', 'Unternehmenssitz');
const depot = l('Depo', 'Warehouse', 'Lager');
const directions = l('Yol tarifi', 'Directions', 'Wegbeschreibung');

function Contact({ locale }: { locale: Locale }) {
  const addressRows = [[headOffice, company.office, Building2], [depot, company.warehouse, Warehouse]] as const;
  return <>
    <PageIntro locale={locale} title={copy.contact[locale]} intro={descriptions.contact[locale]} />
    <div className="shell section request-layout">
      <aside className="contact-details">
        {addressRows.map(([label, address, Icon]) => <section key={address}><Icon size={25} aria-hidden="true" /><h2>{label[locale]}</h2><p>{address}</p>
          <TextLink to={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}>{directions[locale]}</TextLink>
        </section>)}
        <section><MapPin size={25} aria-hidden="true" /><h2>{copy.contact[locale]}</h2>
          <a href={`tel:${company.phone.replaceAll(' ', '')}`}>{company.phone}</a>
          <a href={`tel:${company.mobile.replaceAll(' ', '')}`}>{company.mobile}</a>
          <a href={`mailto:${company.email}`}>{company.email}</a>
          <TextLink to={href(locale, 'quote')}>{copy.request[locale]}</TextLink>
        </section>
      </aside>
      <RequestForm locale={locale} kind="contact" demo={process.env.SITE_MODE !== 'production'} />
    </div>
  </>;
}
function Quote({ locale, item, sector }: { locale: Locale; item?: string; sector?: string }) {
  const entries = Object.fromEntries(products.map((product) => [product.id, { label: product.title[locale], url: productHref(locale, product) }]));
  return <>
    <PageIntro locale={locale} title={copy.request[locale]} intro={descriptions.quote[locale]} />
    <div className="shell section request-layout">
      <QuoteList locale={locale} entries={entries} initialId={item} />
      <RequestForm locale={locale} kind="rfq" allowedIds={Object.keys(entries)} initialSector={sector} demo={process.env.SITE_MODE !== 'production'} />
    </div>
  </>;
}

export function ContentPage({ locale, page, item, sector }: { locale: Locale; page: Exclude<PageKey, 'home' | 'catalog' | 'search'>; item?: string; sector?: string }) {
  switch (page) {
    case 'company':
    case 'about':
    case 'quality':
      return <CompanyPage locale={locale} page={page} />;
    case 'sectors':
      return <><PageIntro locale={locale} title={copy.sectors[locale]} intro={copy.sectorSummary[locale]} /><section className="shell section"><SectorGrid locale={locale} /></section><Closing locale={locale} /></>;
    case 'glx':
      return <>
        <PageIntro locale={locale} title="GLX Engine Parts" intro={copy.glxText[locale]} />
        <section className="shell section prose">
          {media.glx && <Image className="glx-detail-logo" src={media.glx.src} alt="GLX Engine Parts" width={170} height={170} />}
          <h2>{families.engine[locale]}</h2><p>{copy.confirmFit[locale]}</p>
          <div className="action-group"><ButtonLink variant="primary" to={`${href(locale, 'catalog')}?family=engine`}>{copy.explore[locale]}</ButtonLink>
            <ButtonLink to={href(locale, 'quote')} variant="outline">{copy.request[locale]}</ButtonLink></div>
        </section></>;
    case 'quote':
      return <Quote locale={locale} item={item} sector={sector} />;
    case 'contact':
      return <Contact locale={locale} />;
    case 'documents':
      return <><PageIntro locale={locale} title={copy.documents[locale]} intro={descriptions.documents[locale]} /><section className="shell section">
        <ButtonLink to={href(locale, 'contact')} variant="primary">{copy.contact[locale]}</ButtonLink>
      </section></>;
    case 'privacy':
    case 'cookies':
    case 'notice':
      return <><PageIntro locale={locale} title={copy[page][locale]} /><section className="shell section prose">
        <p>{descriptions[page][locale]}</p>
        <TextLink to={href(locale, page === 'notice' ? 'contact' : 'notice')}>{copy[page === 'notice' ? 'contact' : 'notice'][locale]}</TextLink>
      </section></>;
  }
}

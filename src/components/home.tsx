import Image from 'next/image';
import { ArrowDown, ArrowRight, ArrowUpRight, Globe2, Layers3, MapPin } from 'lucide-react';
import { media } from '@/content/site';
import { categories, categoryIds, productHref, products, sectorHref } from '@/lib/catalog';
import { copy, href, l, type Locale } from '@/lib/i18n';
import { ProductCard, SearchBox } from './catalog';
import { ButtonLink, Closing, SectorIcon, SectorVisual, TextLink } from './ui';

const sourcing = l('Endüstriyel tedarik ve dış ticaret', 'Industrial sourcing and trade', 'Industrielle Beschaffung und Handel');
const parts = l('Parça ve malzeme tedariki', 'Parts and materials sourcing', 'Teile- und Materialbeschaffung');

export function SectorGrid({ locale }: { locale: Locale }) {
  return <div className="sector-grid">{categoryIds.map((id) => {
    const category = categories[id];
    return <a className="sector-card" href={sectorHref(locale, id)} key={id}>
      <SectorVisual id={id} locale={locale} />
      <div className="sector-card-copy"><div><h3>{category.title[locale]}</h3><p>{category.description[locale]}</p></div><ArrowUpRight size={23} aria-hidden="true" /></div>
    </a>;
  })}</div>;
}
export function Home({ locale }: { locale: Locale }) {
  const featured = products.filter(({ featured: flag }) => flag);
  const spotlight = products.find(({ id }) => id === 'piston-marin');
  const hero = spotlight?.images[1] ?? spotlight?.images[0];
  return <>
    <section className="hero">
      <div className="shell hero-layout">
        <div className="hero-copy">
          <p className="kicker"><span />{sourcing[locale]}</p>
          <h1>{copy.heroTop[locale]}<br /><em>{copy.heroBottom[locale]}</em></h1>
          <p className="hero-lead">{copy.homeLead[locale]}</p>
          <div className="action-group">
            <ButtonLink variant="primary" to={href(locale, 'catalog')}>{copy.explore[locale]}</ButtonLink>
            <ButtonLink variant="light-outline" to={href(locale, 'quote')}>{copy.request[locale]}</ButtonLink>
          </div>
        </div>

        {hero && spotlight ? <a className="hero-product" href={productHref(locale, spotlight)}>
          <div className="hero-product-image"><div><Image fill preload src={hero.src} alt={hero.alt[locale]} sizes="(max-width: 720px) 255px, 381px" /></div></div>
          <div className="hero-product-caption"><div><span>{categories[spotlight.category].title[locale]}</span><strong>{spotlight.title[locale]}</strong></div><ArrowUpRight size={24} aria-hidden="true" /></div>
        </a> :
          <div className="hero-directory">
            <div className="hero-index-title"><span>{copy.sectors[locale]}</span><ArrowDown size={17} aria-hidden="true" /></div>
            <div className="hero-index">
              {categoryIds.map((id) => <a href={sectorHref(locale, id)} key={id}>
                <SectorIcon id={id} size={34} /><ArrowUpRight className="index-arrow" size={18} aria-hidden="true" />
                <span>{categories[id].title[locale]}</span>
              </a>)}
            </div>
          </div>}
      </div>
    </section>

    <section className="capabilities"><div className="shell capabilities-grid">
      <span><Globe2 aria-hidden="true" />{copy.industrySupply[locale]}</span>
      <span><Layers3 aria-hidden="true" />{parts[locale]}</span>
      <span><MapPin aria-hidden="true" />İzmir, Türkiye</span>
    </div></section>

    <section className="shell section">
      <div className="section-heading"><div><h2>{copy.sectorIntro[locale]}</h2><p>{copy.sectorSummary[locale]}</p></div>
        <TextLink to={href(locale, 'sectors')}>{copy.allSectors[locale]}</TextLink>
      </div>
      <SectorGrid locale={locale} />
    </section>

    <section className="catalog-home section"><div className="shell">
      <div className="section-heading"><div><h2>{copy.catalog[locale]}</h2><p>{copy.catalogIntro[locale]}</p></div>
        <TextLink to={href(locale, 'catalog')}>{copy.allProducts[locale]}</TextLink>
      </div>
      <SearchBox locale={locale} />
      {!!featured.length && <div className="featured-list" aria-label={copy.featured[locale]}>{featured.map((product) => <ProductCard key={product.id} product={product} locale={locale} />)}</div>}
    </div></section>

    <section className="shell section home-company">
      <div>
        <p className="kicker"><span />{copy.company[locale]}</p>
        <h2>{copy.supplyTitle[locale]}</h2><p>{copy.supplyText[locale]}</p>
        <TextLink to={href(locale, 'about')}>{copy.about[locale]}</TextLink>
      </div>
      <a href={href(locale, 'glx')} className="home-glx">
        {media.glx && <Image src={media.glx.src} width={140} height={140} alt="" />}
        <div><h2>GLX Engine Parts</h2><p>{copy.glxText[locale]}</p><ArrowRight size={22} aria-hidden="true" /></div>
      </a>
    </section>
    <Closing locale={locale} />
  </>;
}

import Image from 'next/image';
import { ArrowRight, ChevronDown, Globe2, Mail, MapPin, Phone, Search } from 'lucide-react';
import { company, media } from '@/content/site';
import { categoryIds, categories, sectorHref } from '@/lib/catalog';
import { copy, href, type Locale, type Localized, type PageKey } from '@/lib/i18n';
import { Drawer, LocaleSwitcher } from './site-nav';
import { SectorIcon } from './ui';

export function CompanyName({ footer = false }: { footer?: boolean }) {
  const logo = media.logo;
  return logo ? <Image src={logo.src} width={Math.round(48 * logo.width / logo.height)} height={48} alt="GL Group" className="company-logo" priority={!footer} /> :
    <span className="company-name">GL Group</span>;
}

const topNav = ['company', 'sectors', 'catalog', 'glx', 'contact'] as const;
function SectorMenu({ locale, page }: { locale: Locale; page: 'sectors' | 'catalog' }) {
  return <details className="nav-popover">
    <summary aria-label={copy[page][locale]}><ChevronDown size={13} aria-hidden="true" /></summary>
    <div className="popover">
      {categoryIds.map((id) => <a key={id} href={page === 'sectors' ? sectorHref(locale, id) : `${href(locale, 'catalog')}?category=${id}`}>
        <SectorIcon id={id} size={19} />{categories[id].title[locale]}<ArrowRight size={14} aria-hidden="true" />
      </a>)}
    </div>
  </details>;
}

export function Header({ locale, urls, current }: { locale: Locale; urls: Localized<string>; current: PageKey }) {
  const currentNav = current === 'about' || current === 'quality' ? 'company' : current;
  return <header>
    <a className="skip-link" href="#main">{copy.skip[locale]}</a>
    <div className="utility"><div className="shell utility-row">
      <div className="utility-contact">
        <a href={`tel:${company.phone.replaceAll(' ', '')}`}><Phone size={13} aria-hidden="true" />{company.phone}</a>
        <a href={`mailto:${company.email}`}><Mail size={14} aria-hidden="true" />{company.email}</a>
      </div>
      <div className="utility-right"><Globe2 size={15} aria-hidden="true" /><LocaleSwitcher locale={locale} urls={urls} /></div>
    </div></div>
    <div className="nav-bar"><div className="shell nav-row">
      <a className="brand" href={href(locale, 'home')} aria-label={`GL Group · ${copy.home[locale]}`}><CompanyName /></a>
      <nav aria-label={copy.nav[locale]} className="main-nav">
        {topNav.map((page) => <div className="nav-item" key={page}>
          <a aria-current={page === currentNav ? 'page' : undefined} href={href(locale, page)}>{copy[page][locale]}</a>
          {(page === 'sectors' || page === 'catalog') && <SectorMenu locale={locale} page={page} />}
        </div>)}
      </nav>
      <div className="nav-actions">
        <a className="icon-button nav-search" href={href(locale, 'search')} aria-label={copy.search[locale]}><Search size={22} aria-hidden="true" /></a>
        <a className="button primary header-quote" href={href(locale, 'quote')}>{copy.quote[locale]}<ArrowRight size={16} aria-hidden="true" /></a>
        <Drawer locale={locale} kind="navigation">
          <nav aria-label={copy.nav[locale]} className="mobile-nav">
            {topNav.map((page) => <div key={page}>
              <a href={href(locale, page)}>{copy[page][locale]}<ArrowRight size={16} aria-hidden="true" /></a>
              {page === 'sectors' && <details><summary>{copy.allSectors[locale]}</summary>
                {categoryIds.map((id) => <a key={id} href={sectorHref(locale, id)}>{categories[id].title[locale]}</a>)}
              </details>}
            </div>)}
            <a href={href(locale, 'search')}>{copy.search[locale]}<Search size={17} aria-hidden="true" /></a>
          </nav>
          <LocaleSwitcher locale={locale} urls={urls} />
        </Drawer>
      </div>
    </div></div>
  </header>;
}

export function Footer({ locale }: { locale: Locale }) {
  return <footer className="footer"><div className="shell">
    <div className="footer-main">
      <div><a className="brand footer-brand" href={href(locale, 'home')}><CompanyName footer /></a>
        <p>{company.name}</p><p>İzmir, Türkiye</p>
      </div>
      <div><h2>{copy.sectors[locale]}</h2>{categoryIds.map((id) => <a key={id} href={sectorHref(locale, id)}>{categories[id].title[locale]}</a>)}</div>
      <div><h2>{copy.company[locale]}</h2>
        {(['about', 'quality', 'glx', 'documents', 'contact'] as const).map((page) => <a key={page} href={href(locale, page)}>{copy[page][locale]}</a>)}
      </div>
      <div><h2>{copy.contact[locale]}</h2>
        <a href={`tel:${company.phone.replaceAll(' ', '')}`}><Phone size={16} aria-hidden="true" />{company.phone}</a>
        <a href={`mailto:${company.email}`}><Mail size={16} aria-hidden="true" />{company.email}</a>
        <a href={href(locale, 'contact')}><MapPin size={16} aria-hidden="true" />Alsancak / İzmir</a>
      </div>
    </div>
    <div className="footer-bottom">
      <span>© {new Date().getFullYear()} GL Group. {copy.copyright[locale]}</span>
      <div>{(['privacy', 'cookies', 'notice'] as const).map((page) => <a key={page} href={href(locale, page)}>{copy[page][locale]}</a>)}</div>
    </div>
  </div></footer>;
}

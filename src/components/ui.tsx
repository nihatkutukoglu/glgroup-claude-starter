import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Layers3, Ship, TrainFront, Truck } from 'lucide-react';
import type { ReactNode } from 'react';
import { categories, type CategoryId } from '@/lib/catalog';
import { copy, href, type Locale } from '@/lib/i18n';
import { media } from '@/content/site';

const icons = { gaskets: Layers3, rail: TrainFront, marine: Ship, automotive: Truck };
export function SectorIcon({ id, size = 24 }: { id: CategoryId; size?: number }) {
  const Icon = icons[id];
  return <Icon size={size} strokeWidth={1.55} aria-hidden="true" />;
}

export function SectorVisual({ id, locale, large = false }: { id: CategoryId; locale: Locale; large?: boolean }) {
  const photo = media[id];
  return <div className={`sector-visual sector-${id}${large ? ' sector-visual-large' : ''}`}>
    {photo ? <Image fill preload={large} src={photo.src} sizes={large ? '(max-width: 760px) 100vw, 48vw' : '(max-width: 700px) 100vw, 50vw'} alt={`${categories[id].title[locale]} — ${copy.sectorImage[locale]}`} /> :
      <div className="sector-art" aria-hidden="true"><SectorIcon id={id} size={large ? 116 : 72} /></div>}
  </div>;
}

export function ButtonLink({ to, children, variant = '', external = false }: { to: string; children: ReactNode; variant?: string; external?: boolean }) {
  return <a className={`button ${variant}`} href={to}>{children}{external ? <ArrowUpRight size={17} aria-hidden="true" /> : <ArrowRight size={17} aria-hidden="true" />}</a>;
}

export function TextLink({ to, children }: { to: string; children: ReactNode }) {
  return <a className="text-link" href={to}>{children}<ArrowUpRight size={17} aria-hidden="true" /></a>;
}

export function Breadcrumb({ locale, items }: { locale: Locale; items: Array<{ label: string; to?: string }> }) {
  return <nav className="breadcrumb" aria-label={copy.breadcrumb[locale]}><ol>
    <li><a href={href(locale, 'home')}>{copy.home[locale]}</a></li>
    {items.map((item) => <li key={item.label}>{item.to ? <a href={item.to}>{item.label}</a> : <span aria-current="page">{item.label}</span>}</li>)}
  </ol></nav>;
}

export function PageIntro({ locale, title, intro, parents = [] }: { locale: Locale; title: string; intro?: string; parents?: Array<{ label: string; to: string }> }) {
  return <section className="page-intro"><div className="shell">
    <Breadcrumb locale={locale} items={[...parents, { label: title }]} />
    <h1>{title}</h1>{intro && <p>{intro}</p>}
  </div></section>;
}

export function Closing({ locale }: { locale: Locale }) {
  return <section className="closing"><div className="shell closing-grid">
    <div><h2>{copy.ctaTitle[locale]}</h2><p>{copy.ctaText[locale]}</p></div>
    <ButtonLink to={href(locale, 'quote')} variant="primary">{copy.request[locale]}</ButtonLink>
  </div></section>;
}

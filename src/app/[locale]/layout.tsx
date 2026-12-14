import '@fontsource-variable/manrope';
import '@fontsource-variable/inter';
import '../globals.css';
import { isLocale, locales } from '@/lib/i18n';
import type { ReactNode } from 'react';

export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <html lang={isLocale(locale) ? locale : 'tr'}><body>{children}</body></html>;
}

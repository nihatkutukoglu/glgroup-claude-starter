import { NextResponse, type NextRequest } from 'next/server';
import redirects from '@/content/legacy-redirects.json';
import { isLocale } from '@/lib/i18n';

export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const previous = Object.hasOwn(redirects, path) ? redirects[path as keyof typeof redirects] : undefined;
  if (previous) {
    const target = new URL(previous, request.url);
    for (const [key, value] of request.nextUrl.searchParams) if (!target.searchParams.has(key)) target.searchParams.append(key, value);
    return NextResponse.redirect(target, 301);
  }
  if (path === '/') {
    const preferred = request.cookies.get('gl-locale')?.value;
    return NextResponse.redirect(new URL(`/${preferred && isLocale(preferred) ? preferred : 'tr'}`, request.url), 307);
  }
  const candidate = path.split('/')[1];
  const headers = new Headers(request.headers);
  headers.set('x-gl-locale', isLocale(candidate) ? candidate : 'tr');
  return NextResponse.next({ request: { headers } });
}
export const config = { matcher: ['/((?!_next/|api/|media/|brand/|documents/|favicon.ico|robots.txt|sitemap.xml).*)'] };

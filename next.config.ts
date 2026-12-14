import type { NextConfig } from 'next';
import productData from './src/content/products.json';

const live = process.env.SITE_MODE === 'production';
if (live) {
  if (productData.some(({ status }) => status === 'review')) throw new Error('Review the catalogue before a production build.');
  const required = ['SITE_URL', 'RESEND_API_KEY', 'REQUEST_FROM', 'REQUEST_TO', 'UPSTASH_REDIS_REST_URL',
    'UPSTASH_REDIS_REST_TOKEN', 'REQUEST_HASH_KEY', 'CONTENT_APPROVED'] as const;
  if (required.some((key) => !process.env[key]) || process.env.CONTENT_APPROVED !== 'true' ||
    process.env.SITE_URL !== new URL(process.env.SITE_URL).origin || !process.env.SITE_URL.startsWith('https://'))
    throw new Error('Production requires an HTTPS SITE_URL, approved content and configured delivery services.');
}
const policy = [
  "default-src 'self'", "base-uri 'self'", "object-src 'none'", "frame-ancestors 'none'",
  "form-action 'self'", "img-src 'self' data:", "font-src 'self'",
  "style-src 'self' 'unsafe-inline'", `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === 'development' ? " 'unsafe-eval'" : ""}`,
  "connect-src 'self'", "media-src 'self'",
].join('; ');
const config: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  async headers() {
    return [{ source: '/:path*', headers: [
      { key: 'Content-Security-Policy', value: policy },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
      ...(!live ? [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] : []),
    ] }];
  },
};
export default config;

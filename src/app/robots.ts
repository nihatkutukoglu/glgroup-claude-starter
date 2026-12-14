import type { MetadataRoute } from 'next';
import { live, siteOrigin } from '@/lib/seo';
export default function robots(): MetadataRoute.Robots {
  return live ? { rules: { userAgent: '*', allow: '/', disallow: '/api/' }, sitemap: `${siteOrigin}/sitemap.xml` } : { rules: { userAgent: '*', disallow: '/' } };
}

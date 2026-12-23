import type { MetadataRoute } from 'next'

import { siteConfig } from '@/config/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/fitur', '/help-center', '/changelog', '/contact', '/privacy-policy', '/terms-conditions', '/data-deletion', '/cookie-policy', '/disclaimer'].map((p) => ({
    url: siteConfig.baseUrl + p,
    lastModified: '2026-12-23',
  }))
}

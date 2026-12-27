import type { MetadataRoute } from 'next'
import { CASES, SERVICES, SITE } from '@/lib/content'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const images = [...SERVICES.leak.items.map((s) => s.image.src), ...CASES.items.flatMap((c) => [c.before, c.after]), ...CASES.gallery.map((g) => g.src)]
  return [{ url: `${SITE.url}/`, lastModified: SITE.updated, images: images.map((src) => SITE.url + src) }]
}

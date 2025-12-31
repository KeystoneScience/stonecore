import type { MetadataRoute } from 'next'

const BASE_URL = 'https://stonecore.io'

const ROUTES: ReadonlyArray<string> = [
  '/',
  '/company',
  '/insights',
  '/lab',
  '/support',
  '/press-kit',
]

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date().toISOString().split('T')[0]

  return ROUTES.map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified,
  }))
}

import { defineEventHandler, setHeader } from 'h3'
import { services as fallbackServices } from '../../app/data/services'
import { projects as fallbackProjects } from '../../app/data/projects'

const SITE_URL = 'https://teraki.org'

const staticRoutes = [
  '/',
  '/quem-somos',
  '/servicos',
  '/portefolio',
  '/blog',
  '/carreiras',
  '/faq',
  '/contactos',
  '/privacidade',
]

function escapeXml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;')
}

async function fetchCollection(endpoint: string) {
  const cmsUrl = process.env.STRAPI_URL || ''
  if (!cmsUrl) return null
  try {
    const res = await $fetch<any>(
      `${cmsUrl.replace(/\/$/, '')}/api/${endpoint}?fields[0]=slug&fields[1]=publishedAt&pagination[pageSize]=100`,
      { timeout: 6000 },
    )
    return Array.isArray(res?.data) ? res.data : []
  } catch {
    return null
  }
}

export default defineEventHandler(async (event) => {
  const [servicesRes, projectsRes, postsRes] = await Promise.all([
    fetchCollection('services'),
    fetchCollection('projects'),
    fetchCollection('posts'),
  ])

  const serviceSlugs = servicesRes?.map((item: any) => item.slug).filter(Boolean) ?? fallbackServices.map(s => s.slug)
  const projectSlugs = projectsRes?.map((item: any) => item.slug).filter(Boolean) ?? fallbackProjects.map(p => p.id)
  const posts = postsRes ?? []

  const urls: Array<{ loc: string; lastmod?: string }> = staticRoutes.map(path => ({ loc: path }))
  for (const slug of serviceSlugs) urls.push({ loc: `/servicos/${slug}` })
  for (const slug of projectSlugs) urls.push({ loc: `/portefolio/${slug}` })
  for (const post of posts) {
    if (!post?.slug) continue
    urls.push({ loc: `/blog/${post.slug}`, lastmod: post.publishedAt ? String(post.publishedAt).slice(0, 10) : undefined })
  }

  const body = urls
    .map(item => {
      const loc = escapeXml(`${SITE_URL}${item.loc === '/' ? '/' : item.loc}`)
      const lastmod = item.lastmod ? `<lastmod>${escapeXml(item.lastmod)}</lastmod>` : ''
      return `  <url><loc>${loc}</loc>${lastmod}</url>`
    })
    .join('\n')

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`
})

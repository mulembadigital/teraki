import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'

export interface PageBreadcrumb {
  name: string
  path: string
}

export interface PageSeoInput {
  title: MaybeRefOrGetter<string>
  description: MaybeRefOrGetter<string>
  image?: MaybeRefOrGetter<string | null | undefined>
  type?: 'website' | 'article'
  publishedTime?: MaybeRefOrGetter<string | undefined>
  author?: MaybeRefOrGetter<string | undefined>
  breadcrumbs?: MaybeRefOrGetter<PageBreadcrumb[] | undefined>
  schema?: MaybeRefOrGetter<Record<string, any> | Record<string, any>[] | null | undefined>
  robots?: MaybeRefOrGetter<string | undefined>
}

export function usePageSeo(input: PageSeoInput) {
  const route = useRoute()
  const config = useRuntimeConfig()
  const siteUrl = String(config.public.siteUrl || 'https://teraki.org').replace(/\/$/, '')

  const canonical = computed(() => {
    const path = route.path === '/' ? '/' : route.path.replace(/\/$/, '')
    return `${siteUrl}${path}`
  })
  const title = computed(() => toValue(input.title).trim())
  const description = computed(() => toValue(input.description).trim())
  const image = computed(() => {
    const value = toValue(input.image)
    // Open Graph platforms are more reliable with JPEG/PNG; CMS media is WebP.
    if (!value || !/\.(jpe?g|png)(\?|$)/i.test(value)) return `${siteUrl}/og-image.jpg`
    if (/^https?:\/\//.test(value)) return value
    return `${siteUrl}${value.startsWith('/') ? '' : '/'}${value}`
  })
  const type = input.type || 'website'
  const robots = computed(
    () => toValue(input.robots) || 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  )

  useSeoMeta({
    title,
    description,
    robots,
    ogTitle: title,
    ogDescription: description,
    ogType: type,
    ogUrl: canonical,
    ogSiteName: 'TERAKI',
    ogLocale: 'pt_AO',
    ogImage: image,
    ogImageAlt: title,
    twitterCard: 'summary_large_image',
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: image,
    articlePublishedTime: () => (type === 'article' ? toValue(input.publishedTime) : undefined),
    articleAuthor: () => {
      const author = type === 'article' ? toValue(input.author) : undefined
      return author ? [author] : undefined
    },
  })

  const jsonLd = computed(() => {
    const graph: Record<string, any>[] = []
    const crumbs = toValue(input.breadcrumbs)
    if (crumbs?.length) {
      graph.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: `${siteUrl}${crumb.path === '/' ? '/' : crumb.path.replace(/\/$/, '')}`,
        })),
      })
    }
    const schema = toValue(input.schema)
    if (Array.isArray(schema)) graph.push(...schema.filter(Boolean))
    else if (schema) graph.push(schema)
    return graph
  })

  useHead({
    link: [{ rel: 'canonical', href: canonical }],
    script: computed(() =>
      jsonLd.value.length
        ? [
            {
              type: 'application/ld+json',
              key: 'page-jsonld',
              innerHTML: JSON.stringify(jsonLd.value).replace(/</g, '\\u003c'),
            },
          ]
        : [],
    ),
  })

  return { siteUrl, canonical, title, description, image }
}

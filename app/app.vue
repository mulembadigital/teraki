<script setup lang="ts">
const cms = useCms()
const strapi = useStrapi()
const cmsUrl = String(useRuntimeConfig().public.cmsUrl || '')

const { data: cmsData } = await useAsyncData('cms-content', () => loadCmsContent(strapi, cmsUrl), {
  default: () => cms.value,
})
if (cmsData.value) cms.value = cmsData.value

const { site, services, partners } = useCmsContent()
const siteUrl = String(useRuntimeConfig().public.siteUrl || 'https://teraki.org').replace(/\/$/, '')

useHead({
  titleTemplate: (title?: string) => (title ? `${title} · TERAKI` : 'TERAKI · Construção, Fiscalização, Projetos e Serviços · Huambo'),
})

useSeoMeta({
  description:
    'TERAKI – Comércio, Serviços e Arquitetura, Lda. Construção, fiscalização de obras, estudos e projetos, formação, alimentação escolar, restauração, manutenção e acabamentos em Huambo, Angola.',
  ogSiteName: 'TERAKI',
  ogLocale: 'pt_AO',
})

const jsonLd = computed(() => {
  const organization = {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'Organization'],
    '@id': `${siteUrl}/#organization`,
    name: site.value.name,
    legalName: site.value.legalName,
    url: siteUrl,
    logo: `${siteUrl}/apple-touch-icon.png`,
    image: `${siteUrl}/og-image.jpg`,
    slogan: site.value.tagline,
    email: site.value.email,
    telephone: site.value.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.value.address,
      addressLocality: site.value.city,
      addressRegion: site.value.province,
      addressCountry: 'AO',
    },
    areaServed: [
      { '@type': 'City', name: site.value.city },
      { '@type': 'Country', name: 'Angola' },
    ],
    knowsAbout: services.value.map(s => s.title),
    founder: partners.value.map(p => ({
      '@type': 'Person',
      name: p.name,
      jobTitle: p.role || undefined,
      description: p.area || undefined,
      image: p.image?.src || undefined,
    })),
    sameAs: site.value.socials.map(s => s.href).filter(href => /^https?:\/\//.test(href)),
  }

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    url: siteUrl,
    name: 'TERAKI',
    inLanguage: 'pt-AO',
    publisher: { '@id': `${siteUrl}/#organization` },
  }

  return [organization, website]
})

useHead({
  script: computed(() => [
    {
      type: 'application/ld+json',
      key: 'global-jsonld',
      innerHTML: JSON.stringify(jsonLd.value).replace(/</g, '\\u003c'),
    },
  ]),
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
import { site } from '~/data/site'
import { services } from '~/data/services'

useHead({
  titleTemplate: (title?: string) => (title ? `${title} · TERAKI` : 'TERAKI · Construção, Fiscalização, Projetos e Serviços · Huambo'),
})

useSeoMeta({
  description:
    'TERAKI – Comércio, Serviços e Arquitetura, Lda. Construção, fiscalização de obras, estudos e projetos, formação, alimentação escolar, restauração, manutenção e acabamentos em Huambo, Angola.',
  ogType: 'website',
  ogSiteName: 'TERAKI',
  ogLocale: 'pt_AO',
  twitterCard: 'summary_large_image',
})

const jsonLd = computed(() => ({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: site.legalName,
  alternateName: 'TERAKI',
  slogan: site.tagline,
  email: site.email,
  telephone: site.phone,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Cidade Baixa, Rua Garcia da Horta, Casa s/ número',
    addressLocality: 'Huambo',
    addressCountry: 'AO',
  },
  areaServed: 'Huambo, Angola',
  knowsAbout: services.map(s => s.title),
}))

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(jsonLd.value),
    },
  ],
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
import { ArrowLeft, ArrowUpRight, MapPin } from '@lucide/vue'

const { projects } = useCmsContent()
const route = useRoute()
const project = computed(() => projects.value.find(p => p.id === String(route.params.id)))

if (!project.value) {
  throw createError({ statusCode: 404, statusMessage: 'Projeto não encontrado' })
}

const i = computed(() => projects.value.findIndex(p => p.id === project.value?.id))
const prev = computed(() => projects.value[(i.value - 1 + projects.value.length) % projects.value.length]!)
const next = computed(() => projects.value[(i.value + 1) % projects.value.length]!)
const detail1 = computed(() => project.value?.detail1 ?? {
  slot: 'project-detalhe-1',
  src: '/images/project-detalhe-1.webp',
  alt: 'Detalhe da obra',
})
const detail2 = computed(() => project.value?.detail2 ?? {
  slot: 'project-detalhe-2',
  src: '/images/project-detalhe-2.webp',
  alt: 'Detalhe do acabamento',
})

const siteUrl = String(useRuntimeConfig().public.siteUrl || 'https://teraki.org').replace(/\/$/, '')

usePageSeo({
  title: computed(() => project.value?.title || ''),
  description: computed(() => project.value?.summary || ''),
  image: computed(() => project.value?.image.src),
  breadcrumbs: computed(() => [
    { name: 'Início', path: '/' },
    { name: 'Portefólio', path: '/portefolio' },
    { name: project.value?.title || '', path: `/portefolio/${project.value?.id || ''}` },
  ]),
  schema: computed(() =>
    project.value
      ? {
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: project.value.title,
          description: project.value.summary,
          url: `${siteUrl}/portefolio/${project.value.id}`,
          image: project.value.image.src || undefined,
          genre: project.value.sector,
          creator: { '@id': `${siteUrl}/#organization` },
          locationCreated: { '@type': 'Place', name: project.value.location },
        }
      : null,
  ),
})
</script>

<template>
  <div v-if="project">
    <section class="inverse relative overflow-hidden border-b border-paper/10 bg-ink-900 text-paper">
      <div class="container-brand py-14 sm:py-18 lg:py-20">
        <NuxtLink
          to="/portefolio"
          class="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-paper/60 transition-colors hover:text-gold-400"
        >
          <ArrowLeft class="size-4" aria-hidden="true" />
          Portefólio
        </NuxtLink>
        <div class="mt-6 flex flex-wrap items-end justify-between gap-6">
          <div class="max-w-3xl">
            <p class="text-xs font-bold uppercase tracking-[0.22em] text-gold-400">
              {{ project.sector }} · {{ project.year }}
            </p>
            <h1 class="mt-3 font-display text-4xl leading-[1.02] sm:text-5xl lg:text-6xl">{{ project.title }}</h1>
          </div>
          <p class="flex items-center gap-2 text-sm text-paper/60">
            <MapPin class="size-4 text-gold-500" aria-hidden="true" />
            {{ project.location }}
          </p>
        </div>
      </div>
    </section>

    <section class="bg-paper py-14 lg:py-20">
      <div class="container-brand">
        <MediaFrame :slot="project.image.slot" :src="project.image.src" :alt="project.image.alt" ratio="21/9" priority />
      </div>
    </section>

    <section class="bg-paper pb-16 lg:pb-24">
      <div class="container-brand grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
        <div>
          <h2 class="font-display text-3xl leading-tight sm:text-4xl">O projeto.</h2>
          <p class="mt-5 max-w-2xl text-lg leading-relaxed text-ink-700">{{ project.summary }}</p>
          <div class="mt-6 space-y-4 leading-relaxed text-ink-500">
            <p v-for="(p, idx) in project.body" :key="idx">{{ p }}</p>
          </div>

          <div class="mt-10 grid gap-4 sm:grid-cols-2">
            <MediaFrame :slot="detail1.slot" :src="detail1.src" :alt="detail1.alt" ratio="4/3" tone="light" />
            <MediaFrame :slot="detail2.slot" :src="detail2.src" :alt="detail2.alt" ratio="4/3" tone="light" />
          </div>
        </div>

        <aside class="h-max border border-ink-900/10 bg-white/60 p-6 sm:p-8" aria-labelledby="ambito-titulo">
          <h2 id="ambito-titulo" class="font-display text-2xl">Âmbito do trabalho</h2>
          <ul class="mt-5 space-y-3 text-sm text-ink-700">
            <li v-for="s in project.scope" :key="s" class="flex items-start gap-3">
              <span class="mt-1.5 size-1.5 shrink-0 rotate-45 bg-gold-500" aria-hidden="true" />
              {{ s }}
            </li>
          </ul>
          <dl class="mt-6 grid grid-cols-2 gap-4 border-t border-ink-900/10 pt-5 text-sm">
            <div>
              <dt class="font-bold uppercase tracking-[0.16em] text-ink-500">Sector</dt>
              <dd class="mt-1 text-ink-900">{{ project.sector }}</dd>
            </div>
            <div>
              <dt class="font-bold uppercase tracking-[0.16em] text-ink-500">Ano</dt>
              <dd class="mt-1 text-ink-900">{{ project.year }}</dd>
            </div>
          </dl>
          <NuxtLink to="/contactos" class="btn-gold mt-6 w-full text-sm">
            Pedir algo semelhante
            <ArrowUpRight class="size-4" aria-hidden="true" />
          </NuxtLink>
        </aside>
      </div>
    </section>

    <section class="border-t border-ink-900/10 bg-ink-50 py-12" aria-label="Mais projetos">
      <div class="container-brand grid gap-6 sm:grid-cols-2">
        <NuxtLink :to="`/portefolio/${prev.id}`" class="group border border-ink-900/10 bg-paper p-6 transition-colors hover:border-gold-500/60">
          <p class="text-xs font-bold uppercase tracking-[0.18em] text-ink-500">Anterior</p>
          <p class="mt-2 font-display text-xl text-ink-900 transition-colors group-hover:text-gold-700">{{ prev.title }}</p>
        </NuxtLink>
        <NuxtLink :to="`/portefolio/${next.id}`" class="group border border-ink-900/10 bg-paper p-6 text-right transition-colors hover:border-gold-500/60">
          <p class="text-xs font-bold uppercase tracking-[0.18em] text-ink-500">Seguinte</p>
          <p class="mt-2 font-display text-xl text-ink-900 transition-colors group-hover:text-gold-700">{{ next.title }}</p>
        </NuxtLink>
      </div>
    </section>

    <CtaBanner
      title="Tem um projeto parecido?"
      text="Conte-nos a sua ideia. Respondemos com os próximos passos e um orçamento claro."
    />
  </div>
</template>

<script setup lang="ts">
import { ArrowUpRight, Check } from '@lucide/vue'

const { services, faqs } = useCmsContent()
const route = useRoute()
const service = computed(() => services.value.find(s => s.slug === String(route.params.slug)))

if (!service.value) {
  throw createError({ statusCode: 404, statusMessage: 'Serviço não encontrado' })
}

const others = computed(() => services.value.filter(s => s.slug !== service.value?.slug).slice(0, 4))
const pageFaqs = computed(() => faqs.value.slice(0, 4))
const siteUrl = String(useRuntimeConfig().public.siteUrl || 'https://teraki.org').replace(/\/$/, '')

usePageSeo({
  title: computed(() => service.value?.title || ''),
  description: computed(() => service.value?.summary || ''),
  image: computed(() => service.value?.image.src),
  breadcrumbs: computed(() => [
    { name: 'Início', path: '/' },
    { name: 'Serviços', path: '/servicos' },
    { name: service.value?.title || '', path: `/servicos/${service.value?.slug || ''}` },
  ]),
  schema: computed(() => {
    if (!service.value) return []
    const schema: Record<string, any>[] = [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: service.value.title,
        serviceType: service.value.title,
        description: service.value.summary,
        url: `${siteUrl}/servicos/${service.value.slug}`,
        image: service.value.image.src || undefined,
        provider: { '@id': `${siteUrl}/#organization` },
        areaServed: [{ '@type': 'City', name: 'Huambo' }, { '@type': 'Country', name: 'Angola' }],
      },
    ]
    if (pageFaqs.value.length) {
      schema.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: pageFaqs.value.map(f => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      })
    }
    return schema
  }),
})
</script>

<template>
  <div v-if="service">
    <section class="inverse relative overflow-hidden border-b border-paper/10 bg-ink-900 text-paper">
      <div class="container-brand grid gap-10 py-16 sm:py-20 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-16 lg:py-24">
        <div>
          <NuxtLink to="/servicos" class="text-xs font-bold uppercase tracking-[0.2em] text-paper/50 transition-colors hover:text-gold-400">
            Serviços
          </NuxtLink>
          <h1 class="mt-4 font-display text-4xl leading-[1.02] sm:text-5xl lg:text-6xl">{{ service.title }}</h1>
          <p class="mt-6 max-w-xl text-base leading-relaxed text-paper/70 sm:text-lg">{{ service.summary }}</p>
          <div class="mt-8 flex flex-wrap gap-3">
            <NuxtLink to="/contactos" class="btn-gold">
              Pedir Orçamento
              <ArrowUpRight class="size-4" aria-hidden="true" />
            </NuxtLink>
            <NuxtLink to="/portefolio" class="btn-outline text-paper hover:text-gold-400!">
              Ver Portefólio
            </NuxtLink>
          </div>
        </div>
        <MediaFrame :slot="service.image.slot" :src="service.image.src" :alt="service.image.alt" ratio="16/10" priority />
      </div>
    </section>

    <section class="bg-paper py-16 lg:py-24">
      <div class="container-brand grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div>
          <h2 class="font-display text-3xl leading-tight sm:text-4xl">Como pensamos este serviço.</h2>
          <p class="mt-5 max-w-2xl leading-relaxed text-ink-500">{{ service.intro }}</p>

          <h3 class="mt-12 font-display text-2xl">O que entregamos</h3>
          <ul class="mt-5 space-y-3">
            <li v-for="d in service.deliverables" :key="d" class="flex gap-3 text-ink-700">
              <span class="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-gold-500/15 text-gold-700" aria-hidden="true">
                <Check class="size-3.5" />
              </span>
              <span class="leading-relaxed">{{ d }}</span>
            </li>
          </ul>
        </div>

        <aside class="h-max border border-ink-900/10 bg-white/60 p-6 sm:p-8" aria-labelledby="processo-titulo">
          <h2 id="processo-titulo" class="font-display text-2xl">Como trabalhamos</h2>
          <ol class="mt-6 space-y-6">
            <li v-for="(step, i) in service.process" :key="step.title" class="relative flex gap-4">
              <span class="flex size-9 shrink-0 items-center justify-center rounded-full border border-gold-500/60 font-display text-sm text-gold-700">
                {{ i + 1 }}
              </span>
              <div class="pb-6" :class="i < service.process.length - 1 ? 'border-b border-ink-900/10' : ''">
                <h3 class="font-bold text-ink-900">{{ step.title }}</h3>
                <p class="mt-1 text-sm leading-relaxed text-ink-500">{{ step.text }}</p>
              </div>
            </li>
          </ol>
        </aside>
      </div>
    </section>

    <section class="border-y border-ink-900/10 bg-ink-50 py-16 lg:py-20">
      <div class="container-brand grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <div>
          <h2 class="font-display text-3xl leading-tight">Outros serviços.</h2>
          <NuxtLink to="/servicos" class="link-underline mt-4 inline-block text-sm font-bold text-ink-900">
            Ver os oito serviços
          </NuxtLink>
        </div>
        <ul class="divide-y divide-ink-900/10 border-y border-ink-900/10">
          <li v-for="s in others" :key="s.slug">
            <NuxtLink :to="`/servicos/${s.slug}`" class="group flex items-center justify-between gap-4 py-4">
              <span class="font-display text-lg text-ink-900 transition-colors group-hover:text-gold-700">{{ s.title }}</span>
              <ArrowUpRight class="size-4 text-ink-400 transition-colors group-hover:text-gold-600" aria-hidden="true" />
            </NuxtLink>
          </li>
        </ul>
      </div>
    </section>

    <section class="bg-paper py-16 lg:py-20">
      <div class="container-brand grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <div>
          <h2 class="font-display text-3xl leading-tight">Perguntas frequentes.</h2>
          <NuxtLink to="/faq" class="link-underline mt-4 inline-block text-sm font-bold text-ink-900">
            Ver todas as perguntas
          </NuxtLink>
        </div>
        <div class="border-t border-ink-900/10">
          <AccordionItem v-for="(f, i) in pageFaqs" :key="f.question" :question="f.question" :answer="f.answer" :default-open="i === 0" />
        </div>
      </div>
    </section>

    <CtaBanner
      :title="`Precisa de ${service.shortTitle.toLowerCase()}?`"
      text="Envie-nos os detalhes do seu projeto. Respondemos com uma proposta clara."
    />
  </div>
</template>

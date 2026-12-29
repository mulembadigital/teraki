<script setup lang="ts">
import { Compass, Handshake, HeartHandshake, ShieldCheck } from '@lucide/vue'

const { services, site, partners } = useCmsContent()
const leadershipNames = computed(() => partners.value.map(p => p.name).join(' e '))
const siteUrl = String(useRuntimeConfig().public.siteUrl || 'https://teraki.org').replace(/\/$/, '')

usePageSeo({
  title: 'Quem Somos',
  description:
    'Conheça a TERAKI – Comércio, Serviços e Arquitetura, Lda: sociedade angolana com sede em Huambo, gerida por Álvaro Martins Catumbela Calunga e Euclides Amaro Valério Chienco.',
  breadcrumbs: [
    { name: 'Início', path: '/' },
    { name: 'Quem Somos', path: '/quem-somos' },
  ],
  schema: computed(() => [
    {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: 'Quem Somos · TERAKI',
      url: `${siteUrl}/quem-somos`,
      about: { '@id': `${siteUrl}/#organization` },
    },
    ...partners.value.map(p => ({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: p.name,
      jobTitle: p.role || undefined,
      description: p.area || undefined,
      image: p.image?.src || undefined,
      worksFor: { '@id': `${siteUrl}/#organization` },
    })),
  ]),
})

const values = [
  {
    icon: ShieldCheck,
    title: 'Rigor técnico',
    text: 'Cada obra, projeto ou refeição segue um processo verificável. Documentamos tudo e assumimos o que fazemos.',
  },
  {
    icon: HeartHandshake,
    title: 'Emoção no detalhe',
    text: 'O nome diz tudo: queremos que quem vive os nossos espaços sinta algo. Materiais, luz e acabamento importam.',
  },
  {
    icon: Handshake,
    title: 'Proximidade',
    text: 'Falamos a mesma língua dos clientes: visitas, relatórios regulares e resposta rápida a cada dúvida.',
  },
  {
    icon: Compass,
    title: 'Formação local',
    text: 'Formamos e recebemos estagiários. O desenvolvimento de Huambo passa por quem cá constrói.',
  },
]
</script>

<template>
  <div>
    <PageHero
      title="Arquitetura, obra e serviço. Com emoção."
      lead="Somos uma sociedade angolana com sede em Huambo, que junta construção, engenharia e serviços essenciais sob o mesmo padrão de qualidade."
    />

    <section class="bg-paper py-16 lg:py-24" aria-labelledby="historia-titulo">
      <div class="container-brand grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <MediaFrame slot="about-team" src="/images/about-team.webp" alt="Equipa técnica a analisar plantas em obra" ratio="4/3" tone="light" />
        </Reveal>
        <Reveal :delay="0.1">
          <h2 id="historia-titulo" class="font-display text-3xl leading-tight sm:text-4xl">
            Quem é a TERAKI.
          </h2>
          <div class="mt-6 space-y-4 leading-relaxed text-ink-500">
            <p>
              A <strong class="text-ink-900">{{ site.legalName }}</strong> é uma sociedade comercial
              angolana registada em 2020, com sede em {{ site.city }}. Nasceu para servir empresas,
              instituições e famílias com um leque invulgarmente largo de competências: obras,
              fiscalização, estudos e projetos, formação, alimentação escolar, restauração,
              manutenção e acabamentos.
            </p>
            <p v-if="leadershipNames">
              A gerência é exercida por {{ leadershipNames }},
              que acompanham pessoalmente os projetos e respondem por eles.
            </p>
            <p>
              Acreditamos que a emoção não é inimiga do rigor: é o que fica quando um espaço é bem
              pensado, bem construído e bem servido.
            </p>
          </div>
          <dl class="mt-8 grid grid-cols-2 gap-6 border-t border-ink-900/10 pt-6 text-sm">
            <div>
              <dt class="font-bold uppercase tracking-[0.16em] text-ink-500">Sede</dt>
              <dd class="mt-1 text-ink-900">{{ site.city }}, Angola</dd>
            </div>
            <div>
              <dt class="font-bold uppercase tracking-[0.16em] text-ink-500">Registo</dt>
              <dd class="mt-1 text-ink-900">Sociedade comercial · 2020</dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>

    <section class="relative overflow-hidden bg-ink-900 py-20 text-paper lg:py-24" aria-label="Missão">
      <div class="pointer-events-none absolute -left-16 bottom-0 size-64 rotate-45 rounded-[3rem] border border-gold-500/20" aria-hidden="true" />
      <div class="container-brand relative">
        <p class="max-w-4xl font-display text-3xl leading-[1.15] sm:text-4xl lg:text-5xl">
          “Existem pessoas e instituições que precisam de obras e serviços em que possam confiar.
          <span class="text-gold-400">Existimos para que sintam isso à volta delas.</span>”
        </p>
        <p class="mt-6 text-xs font-bold uppercase tracking-[0.24em] text-paper/50">A nossa missão</p>
      </div>
    </section>

    <section class="bg-paper py-16 lg:py-24" aria-labelledby="valores-titulo">
      <div class="container-brand">
        <h2 id="valores-titulo" class="font-display text-3xl leading-tight sm:text-4xl">O que nos guia.</h2>
        <div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <Reveal v-for="(v, i) in values" :key="v.title" :delay="i * 0.08">
            <div class="flex h-full flex-col gap-4 border border-ink-900/10 bg-white/60 p-6">
              <component :is="v.icon" class="size-7 text-gold-600" aria-hidden="true" />
              <h3 class="font-display text-xl text-ink-900">{{ v.title }}</h3>
              <p class="text-sm leading-relaxed text-ink-500">{{ v.text }}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>

    <section class="border-y border-ink-900/10 bg-ink-50 py-16 lg:py-24" aria-labelledby="gerencia-titulo">
      <div class="container-brand grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div>
          <h2 id="gerencia-titulo" class="font-display text-3xl leading-tight sm:text-4xl">Gerência.</h2>
          <p class="mt-4 max-w-md leading-relaxed text-ink-500">
            Os sócios gerentes acompanham cada frente de trabalho, do orçamento à entrega.
          </p>
        </div>
        <ul class="grid gap-6 sm:grid-cols-2">
          <li v-for="p in partners" :key="p.name" class="border border-ink-900/10 bg-paper p-6 sm:p-8">
            <img
              v-if="p.image?.src"
              :src="p.image.src"
              :alt="p.image.alt"
              loading="lazy"
              class="size-28 rounded-2xl object-cover object-center border border-gold-500/30"
            >
            <span v-else class="flex size-14 rotate-45 items-center justify-center rounded-xl border border-gold-500/50" aria-hidden="true">
              <span class="-rotate-45 font-display text-xl text-gold-700">{{ p.name.split(' ').map(w => w[0]).slice(0, 2).join('') }}</span>
            </span>
            <h3 class="mt-5 font-display text-xl leading-snug text-ink-900">{{ p.name }}</h3>
            <p class="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-gold-700">{{ p.role }}</p>
            <p class="mt-3 text-sm leading-relaxed text-ink-500">{{ p.area }}</p>
          </li>
        </ul>
      </div>
    </section>

    <section class="bg-paper py-16 lg:py-24" aria-labelledby="areas-titulo">
      <div class="container-brand">
        <div class="flex flex-wrap items-end justify-between gap-4">
          <h2 id="areas-titulo" class="font-display text-3xl leading-tight sm:text-4xl">As nossas áreas.</h2>
          <NuxtLink to="/servicos" class="link-underline text-sm font-bold text-ink-900">
            Ver todos os serviços
          </NuxtLink>
        </div>
        <ul class="mt-8 flex flex-wrap gap-2">
          <li v-for="s in services" :key="s.slug">
            <NuxtLink
              :to="`/servicos/${s.slug}`"
              class="inline-flex items-center gap-2 rounded-full border border-ink-900/15 px-4 py-2 text-sm text-ink-700 transition-colors hover:border-gold-500 hover:text-gold-700"
            >
              {{ s.shortTitle }}
            </NuxtLink>
          </li>
        </ul>
      </div>
    </section>

    <CtaBanner />
  </div>
</template>

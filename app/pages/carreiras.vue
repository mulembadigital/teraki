<script setup lang="ts">
import { ArrowUpRight, MapPin, Plus } from '@lucide/vue'

const { jobs, site } = useCmsContent()
const siteUrl = String(useRuntimeConfig().public.siteUrl || 'https://teraki.org').replace(/\/$/, '')

usePageSeo({
  title: 'Carreiras',
  description:
    'Vagas e estágios na TERAKI, Huambo: engenharia civil, fiscalização, restauração e alimentação escolar. Candidatura por e-mail.',
  breadcrumbs: [
    { name: 'Início', path: '/' },
    { name: 'Carreiras', path: '/carreiras' },
  ],
  schema: computed(() => ({
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Carreiras · TERAKI',
    url: `${siteUrl}/carreiras`,
    description: 'Vagas e estágios na TERAKI em Huambo, Angola.',
    hasPart: jobs.value.map(j => ({
      '@type': 'JobPosting',
      title: j.title,
      description: j.summary,
      hiringOrganization: { '@id': `${siteUrl}/#organization` },
      jobLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: j.location, addressCountry: 'AO' } },
      employmentType: j.type === 'Estágio' ? 'INTERN' : j.type === 'Part-time' ? 'PART_TIME' : 'FULL_TIME',
    })),
  })),
})

const applyHref = (jobTitle?: string) =>
  `mailto:${site.value.email}?subject=${encodeURIComponent(jobTitle ? `Candidatura · ${jobTitle}` : 'Candidatura espontânea')}`
</script>

<template>
  <div>
    <PageHero
      title="Trabalha connosco."
      lead="Construímos em Huambo com gente de Huambo. Procuramos pessoas rigorosas, curiosas e que gostem do que fazem."
    />

    <section class="bg-paper py-16 lg:py-20" aria-labelledby="vagas-titulo">
      <div class="container-brand grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
        <div>
          <h2 id="vagas-titulo" class="font-display text-3xl leading-tight sm:text-4xl">Vagas abertas.</h2>
          <p class="mt-4 max-w-xl leading-relaxed text-ink-500">
            Envie a candidatura por e-mail com o assunto indicado. Aceitamos candidaturas espontâneas
            para estágios em obra e serviços.
          </p>

          <div class="mt-8 divide-y divide-ink-900/10 border-y border-ink-900/10">
            <details v-for="(job, i) in jobs" :key="job.id" class="group" :open="i === 0">
              <summary
                class="flex cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden"
              >
                <span>
                  <span class="flex flex-wrap items-center gap-3">
                    <span class="font-display text-xl text-ink-900 sm:text-2xl">{{ job.title }}</span>
                    <span class="rounded-full border border-gold-500/50 px-3 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-gold-700">
                      {{ job.type }}
                    </span>
                  </span>
                  <span class="mt-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">
                    <MapPin class="size-3.5" aria-hidden="true" />
                    {{ job.location }} · {{ job.department }}
                  </span>
                </span>
                <span class="flex size-9 shrink-0 items-center justify-center rounded-full border border-ink-900/15 text-ink-500 transition-all duration-300 group-open:rotate-45 group-open:border-gold-500 group-open:bg-gold-500 group-open:text-ink-900">
                  <Plus class="size-4" aria-hidden="true" />
                </span>
              </summary>
              <div class="pb-6">
                <p class="max-w-xl leading-relaxed text-ink-500">{{ job.summary }}</p>
                <h3 class="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-ink-500">Requisitos</h3>
                <ul class="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink-700">
                  <li v-for="r in job.requirements" :key="r">{{ r }}</li>
                </ul>
                <a :href="applyHref(job.title)" class="btn-dark mt-5 text-sm">
                  Candidatar-me
                  <ArrowUpRight class="size-4" aria-hidden="true" />
                </a>
              </div>
            </details>
          </div>
        </div>

        <aside class="h-max">
          <MediaFrame slot="careers" src="/images/careers.webp" alt="Equipa jovem em briefing de obra" ratio="4/3" tone="light" />
          <div class="border border-ink-900/10 border-t-0 p-6">
            <h2 class="font-display text-xl">Candidatura espontânea</h2>
            <p class="mt-2 text-sm leading-relaxed text-ink-500">
              Não há vaga certa para ti? Escreve na mesma: diz o que sabes fazer e junta o CV.
            </p>
            <a :href="applyHref()" class="btn-outline mt-4 text-sm">
              Enviar e-mail
              <ArrowUpRight class="size-4" aria-hidden="true" />
            </a>
          </div>
        </aside>
      </div>
    </section>
  </div>
</template>

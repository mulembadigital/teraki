<script setup lang="ts">
import { projectSectors } from '~/data/projects'

const { projects } = useCmsContent()
const siteUrl = String(useRuntimeConfig().public.siteUrl || 'https://teraki.org').replace(/\/$/, '')

usePageSeo({
  title: 'Portefólio',
  description:
    'Projetos e obras da TERAKI em Huambo: construção, fiscalização, estudos e projetos, manutenção, acabamentos e restauração.',
  breadcrumbs: [
    { name: 'Início', path: '/' },
    { name: 'Portefólio', path: '/portefolio' },
  ],
  schema: computed(() => ({
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Portefólio TERAKI',
    description: 'Projetos e obras da TERAKI em Huambo e Angola.',
    hasPart: projects.value.map(p => ({
      '@type': 'CreativeWork',
      name: p.title,
      url: `${siteUrl}/portefolio/${p.id}`,
      image: p.image.src || undefined,
    })),
  })),
})

const active = ref<string>('Todos')
const filters = computed(() => [
  'Todos',
  ...new Set([...projectSectors, ...projects.value.map(p => p.sector)]),
])
const filtered = computed(() =>
  active.value === 'Todos' ? projects.value : projects.value.filter(p => p.sector === active.value),
)
</script>

<template>
  <div>
    <PageHero
      title="Portefólio."
      lead="Uma amostra do que fazemos. As imagens são placeholders até recebermos a fotografia final de cada obra."
    />

    <section class="bg-paper py-16 lg:py-20" aria-label="Projetos">
      <div class="container-brand">
        <div class="flex flex-wrap gap-2" role="group" aria-label="Filtrar projetos por área">
          <button
            v-for="f in filters"
            :key="f"
            type="button"
            class="rounded-full border px-4 py-2 text-sm font-semibold transition-colors"
            :class="
              active === f
                ? 'border-ink-900 bg-ink-900 text-paper'
                : 'border-ink-900/15 text-ink-700 hover:border-gold-500 hover:text-gold-700'
            "
            :aria-pressed="active === f"
            @click="active = f"
          >
            {{ f }}
          </button>
        </div>

        <TransitionGroup
          tag="ul"
          name="cards"
          class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          aria-live="polite"
        >
          <li v-for="p in filtered" :key="p.id">
            <NuxtLink :to="`/portefolio/${p.id}`" class="block h-full">
              <article class="group flex h-full flex-col border border-ink-900/10 bg-paper transition-colors hover:border-gold-500/60">
                <MediaFrame :slot="p.image.slot" :src="p.image.src" :alt="p.image.alt" ratio="4/3" class="rounded-none!" />
                <div class="flex flex-1 flex-col gap-2 p-5">
                  <p class="text-[11px] font-bold uppercase tracking-[0.18em] text-gold-700">
                    {{ p.sector }} · {{ p.year }}
                  </p>
                  <h2 class="font-display text-xl leading-snug text-ink-900 transition-colors group-hover:text-gold-700">{{ p.title }}</h2>
                  <p class="text-sm leading-relaxed text-ink-500">{{ p.summary }}</p>
                  <p class="mt-auto flex items-center gap-2 pt-3 text-xs font-bold uppercase tracking-[0.16em] text-ink-900">
                    {{ p.location }}
                    <span class="h-px w-8 bg-gold-500" aria-hidden="true" />
                  </p>
                </div>
              </article>
            </NuxtLink>
          </li>
        </TransitionGroup>

        <p v-if="!filtered.length" class="mt-10 text-ink-500">Ainda não há projetos nesta categoria.</p>
      </div>
    </section>

    <CtaBanner
      title="Quer o seu projeto aqui?"
      text="Conte-nos a sua ideia. Tratamos da obra, do projeto ou dos acabamentos."
    />
  </div>
</template>

<style scoped>
.cards-enter-active,
.cards-leave-active,
.cards-move {
  transition: all 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}
.cards-enter-from,
.cards-leave-to {
  opacity: 0;
  transform: translateY(12px);
}
.cards-leave-active {
  position: absolute;
  width: 100%;
}
</style>

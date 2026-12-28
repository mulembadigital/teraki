<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'

const { projects } = useCmsContent()
const featured = computed(() => projects.value.slice(0, 3))
</script>

<template>
  <section class="bg-paper py-20 lg:py-28" aria-labelledby="projetos-titulo">
    <div class="container-brand">
      <div class="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p class="text-xs font-bold uppercase tracking-[0.24em] text-gold-700">Portefólio</p>
          <h2 id="projetos-titulo" class="mt-4 max-w-xl font-display text-4xl leading-[1.05] sm:text-5xl">
            Obras que falam por nós.
          </h2>
        </div>
        <NuxtLink to="/portefolio" class="btn-outline">
          Ver portefólio
          <ArrowUpRight class="size-4" aria-hidden="true" />
        </NuxtLink>
      </div>

      <div class="mt-12 grid gap-6 lg:grid-cols-2">
        <Reveal class="lg:col-span-2">
          <NuxtLink :to="`/portefolio/${featured[0]!.id}`" class="group block">
            <MediaFrame
              :slot="featured[0]!.image.slot"
              :src="featured[0]!.image.src"
              :alt="featured[0]!.image.alt"
              ratio="21/9"
              class="transition-transform duration-700 group-hover:scale-[1.005]"
            />
            <div class="mt-4 flex flex-wrap items-baseline justify-between gap-2">
              <h3 class="font-display text-2xl text-ink-900 transition-colors group-hover:text-gold-700 sm:text-3xl">
                {{ featured[0]!.title }}
              </h3>
              <p class="text-xs font-bold uppercase tracking-[0.18em] text-ink-500">
                {{ featured[0]!.sector }} · {{ featured[0]!.location }} · {{ featured[0]!.year }}
              </p>
            </div>
          </NuxtLink>
        </Reveal>

        <Reveal v-for="(p, i) in featured.slice(1)" :key="p.id" :delay="i * 0.1">
          <NuxtLink :to="`/portefolio/${p.id}`" class="group block">
            <MediaFrame :slot="p.image.slot" :src="p.image.src" :alt="p.image.alt" ratio="4/3" />
            <div class="mt-4 flex flex-wrap items-baseline justify-between gap-2">
              <h3 class="font-display text-xl text-ink-900 transition-colors group-hover:text-gold-700 sm:text-2xl">
                {{ p.title }}
              </h3>
              <p class="text-xs font-bold uppercase tracking-[0.18em] text-ink-500">
                {{ p.sector }} · {{ p.year }}
              </p>
            </div>
          </NuxtLink>
        </Reveal>
      </div>
    </div>
  </section>
</template>

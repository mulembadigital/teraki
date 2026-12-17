<script setup lang="ts">
import { ArrowDown, ArrowUpRight, MapPin } from '@lucide/vue'
import { site } from '~/data/site'

const reduced = usePrefersReducedMotion()
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]
const enter = (delay: number) =>
  reduced.value
    ? { initial: false, animate: {} }
    : {
        initial: { opacity: 0, y: 32 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.8, delay, ease: EASE },
      }
</script>

<template>
  <section class="inverse relative isolate flex min-h-[92vh] flex-col justify-end overflow-hidden bg-ink-900 text-paper">
    <MediaFrame
      slot="hero-home"
      src="/images/hero-home.webp"
      alt="Estrutura de betão em construção ao pôr do sol, no Huambo"
      :caption="false"
      priority
      class="absolute! inset-0 aspect-auto! h-full! w-full! rounded-none! opacity-70"
    />
    <div
      class="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink-900 via-ink-900/70 to-ink-900/20"
      aria-hidden="true"
    />
    <div class="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-ink-900 to-transparent" aria-hidden="true" />

    <ClientOnly>
      <HomeDiamondScene />
    </ClientOnly>

    <div class="container-brand relative flex flex-1 flex-col justify-end pb-16 pt-36 sm:pb-20">
      <Motion v-bind="enter(0.1)">
        <p class="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-gold-400">
          <MapPin class="size-4" aria-hidden="true" />
          {{ site.city }} · Angola
        </p>
      </Motion>

      <Motion v-bind="enter(0.22)" class="mt-6">
        <h1 class="max-w-4xl font-display text-[clamp(2.6rem,7vw,5.5rem)] leading-[0.98]">
          Construímos com <span class="text-gold-400">emoção</span>, entregamos com rigor.
        </h1>
      </Motion>

      <Motion v-bind="enter(0.34)" class="mt-6 max-w-xl">
        <p class="text-base leading-relaxed text-paper/75 sm:text-lg">
          Oito áreas de serviço, uma só equipa. Construção, fiscalização, projetos, formação e
          serviços essenciais para empresas, instituições e famílias.
        </p>
      </Motion>

      <Motion v-bind="enter(0.46)" class="mt-9 flex flex-wrap items-center gap-3">
        <NuxtLink to="/servicos" class="btn-gold">
          Explorar Serviços
          <ArrowUpRight class="size-4" aria-hidden="true" />
        </NuxtLink>
        <NuxtLink to="/contactos" class="btn-outline text-paper hover:text-gold-400!">
          Falar Connosco
        </NuxtLink>
      </Motion>
    </div>

    <div class="container-brand relative flex items-end justify-between border-t border-paper/15 py-5">
      <p class="text-[11px] font-bold uppercase tracking-[0.3em] text-paper/50">
        Ter emoção em sua volta
      </p>
      <a
        href="#servicos-destaque"
        class="group flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-paper/60 transition-colors hover:text-gold-400"
      >
        Descer
        <ArrowDown class="size-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
      </a>
    </div>
  </section>
</template>

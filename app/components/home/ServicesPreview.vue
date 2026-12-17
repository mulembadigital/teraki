<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'
import { services } from '~/data/services'
</script>

<template>
  <section id="servicos-destaque" class="bg-paper py-20 lg:py-28" aria-labelledby="servicos-titulo">
    <div class="container-brand grid gap-12 lg:grid-cols-[0.9fr_1.4fr] lg:gap-20">
      <div class="lg:sticky lg:top-28 lg:self-start">
        <p class="text-xs font-bold uppercase tracking-[0.24em] text-gold-700">O que fazemos</p>
        <h2 id="servicos-titulo" class="mt-4 font-display text-4xl leading-[1.05] sm:text-5xl">
          Oito serviços, um padrão só.
        </h2>
        <p class="mt-5 max-w-md leading-relaxed text-ink-500">
          Da primeira planta à última demão. Da refeição escolar à manutenção do edifício.
          Cada serviço tem página própria, com detalhe do que entregamos e como trabalhamos.
        </p>
        <NuxtLink to="/servicos" class="btn-dark mt-8">
          Ver todos os serviços
          <ArrowUpRight class="size-4" aria-hidden="true" />
        </NuxtLink>
      </div>

      <ul class="divide-y divide-ink-900/10 border-y border-ink-900/10">
        <li v-for="(s, i) in services" :key="s.slug">
          <NuxtLink
            :to="`/servicos/${s.slug}`"
            class="group flex items-center gap-5 py-5 transition-colors sm:gap-7 sm:py-6"
          >
            <span class="w-7 shrink-0 text-xs font-bold tracking-[0.2em] text-ink-500">
              {{ String(i + 1).padStart(2, '0') }}
            </span>
            <component
              :is="serviceIcon(s.icon)"
              class="size-6 shrink-0 text-gold-600 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
              aria-hidden="true"
            />
            <span class="flex-1">
              <span class="block font-display text-xl text-ink-900 transition-transform duration-300 group-hover:translate-x-1 sm:text-2xl">
                {{ s.title }}
              </span>
              <span class="mt-1 block max-w-lg text-sm leading-relaxed text-ink-500">
                {{ s.summary }}
              </span>
            </span>
            <ArrowUpRight
              class="size-5 shrink-0 text-ink-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-600"
              aria-hidden="true"
            />
          </NuxtLink>
        </li>
      </ul>
    </div>
  </section>
</template>

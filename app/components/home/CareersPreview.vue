<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'
import { jobs } from '~/data/jobs'
</script>

<template>
  <section class="border-y border-ink-900/10 bg-ink-50 py-20 lg:py-24" aria-labelledby="carreiras-home">
    <div class="container-brand grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
      <div>
        <h2 id="carreiras-home" class="font-display text-4xl leading-[1.05] sm:text-5xl">
          Trabalha connosco.
        </h2>
        <p class="mt-5 max-w-md leading-relaxed text-ink-500">
          Construímos em Huambo com gente de Huambo. Engenharia, fiscalização e serviços — há
          espaço para quem gosta do que faz.
        </p>
        <NuxtLink to="/carreiras" class="btn-dark mt-8">
          Ver carreiras
          <ArrowUpRight class="size-4" aria-hidden="true" />
        </NuxtLink>
      </div>

      <ul class="divide-y divide-ink-900/10 border-y border-ink-900/10">
        <li v-for="job in jobs" :key="job.id">
          <NuxtLink :to="`/carreiras`" class="group flex items-center justify-between gap-4 py-5">
            <span>
              <span class="block font-display text-xl text-ink-900 transition-colors group-hover:text-gold-700 sm:text-2xl">
                {{ job.title }}
              </span>
              <span class="mt-1 block text-xs font-bold uppercase tracking-[0.16em] text-ink-500">
                {{ job.location }} · {{ job.department }} · {{ job.type }}
              </span>
            </span>
            <ArrowUpRight class="size-5 shrink-0 text-ink-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-600" aria-hidden="true" />
          </NuxtLink>
        </li>
      </ul>
    </div>
  </section>
</template>

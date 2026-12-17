<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'
import type { Service } from '~/data/services'

defineProps<{ service: Service; index: number }>()
</script>

<template>
  <NuxtLink
    :to="`/servicos/${service.slug}`"
    class="group relative flex flex-col gap-4 border border-ink-900/10 bg-paper p-6 transition-all duration-500 hover:border-gold-500/60 hover:bg-white sm:p-8"
  >
    <div class="flex items-start justify-between gap-4">
      <span class="text-xs font-bold tracking-[0.2em] text-ink-500">
        {{ String(index + 1).padStart(2, '0') }}
      </span>
      <ArrowUpRight
        class="size-5 text-ink-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-600"
        aria-hidden="true"
      />
    </div>

    <component :is="serviceIcon(service.icon)" class="size-8 text-gold-600" aria-hidden="true" />

    <h3 class="font-display text-xl leading-snug text-ink-900 sm:text-2xl">
      {{ service.title }}
    </h3>
    <p class="text-sm leading-relaxed text-ink-500">{{ service.summary }}</p>

    <span
      class="mt-auto inline-flex items-center gap-2 pt-3 text-xs font-bold uppercase tracking-[0.16em] text-ink-900"
    >
      Saber mais
      <span class="h-px w-8 bg-gold-500 transition-all duration-300 group-hover:w-12" aria-hidden="true" />
    </span>
  </NuxtLink>
</template>

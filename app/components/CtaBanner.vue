<script setup lang="ts">
import { ArrowUpRight, MessageCircle } from '@lucide/vue'
const { site } = useCmsContent()

withDefaults(
  defineProps<{
    title?: string
    text?: string
  }>(),
  {
    title: 'Vamos construir algo com emoção?',
    text: 'Conte-nos o que precisa. Respondemos com os próximos passos e um orçamento claro.',
  },
)

const wa = computed(() => `https://wa.me/${site.value.whatsapp.replace(/\D/g, '')}`)
</script>

<template>
  <section class="inverse relative overflow-hidden bg-ink-900 text-paper">
    <div class="pointer-events-none absolute inset-0" aria-hidden="true">
      <div class="absolute -left-24 top-1/2 h-72 w-72 -translate-y-1/2 rotate-45 rounded-[3rem] border border-gold-500/20" />
      <div class="absolute -right-16 -top-24 h-80 w-80 rotate-45 rounded-[3.5rem] border border-gold-500/25" />
      <div class="absolute right-24 bottom-0 h-px w-40 bg-gold-500/50" />
    </div>

    <div class="container-brand relative flex flex-col items-start gap-10 py-20 lg:flex-row lg:items-end lg:justify-between lg:py-24">
      <div class="max-w-2xl">
        <h2 class="font-display text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">{{ title }}</h2>
        <p class="mt-5 max-w-xl text-base leading-relaxed text-ink-200/75 sm:text-lg">{{ text }}</p>
      </div>
      <div class="flex flex-wrap gap-3">
        <NuxtLink to="/contactos" class="btn-gold">
          Pedir Orçamento
          <ArrowUpRight class="size-4" aria-hidden="true" />
        </NuxtLink>
        <a
          :href="wa"
          target="_blank"
          rel="noopener"
          class="btn-outline text-paper hover:text-gold-400!"
        >
          <MessageCircle class="size-4" aria-hidden="true" />
          WhatsApp
        </a>
      </div>
    </div>
  </section>
</template>

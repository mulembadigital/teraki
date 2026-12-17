<script setup lang="ts">
withDefaults(
  defineProps<{
    title: string
    lead?: string
    tone?: 'light' | 'dark'
  }>(),
  { tone: 'light' },
)
</script>

<template>
  <section
    :class="[
      tone === 'dark' ? 'inverse bg-ink-900 text-paper' : 'bg-paper text-ink-900',
      'relative overflow-hidden border-b',
      tone === 'dark' ? 'border-paper/10' : 'border-ink-900/10',
    ]"
  >
    <div
      class="pointer-events-none absolute -right-20 -top-24 size-72 rotate-45 rounded-[3rem] border"
      :class="tone === 'dark' ? 'border-gold-500/20' : 'border-gold-500/25'"
      aria-hidden="true"
    />
    <div class="container-brand relative py-16 sm:py-20 lg:py-24">
      <h1 class="max-w-4xl font-display text-4xl leading-[1.02] sm:text-5xl lg:text-6xl">
        {{ title }}
      </h1>
      <p
        v-if="lead"
        class="mt-6 max-w-2xl text-base leading-relaxed sm:text-lg"
        :class="tone === 'dark' ? 'text-paper/70' : 'text-ink-500'"
      >
        {{ lead }}
      </p>
      <div class="mt-8 h-px w-24 bg-gold-500" aria-hidden="true" />
    </div>
  </section>
</template>

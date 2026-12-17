<script setup lang="ts">
const facts = [
  { value: '8', label: 'áreas de serviço' },
  { value: '2', label: 'sócios na gerência' },
  { value: '2020', label: 'registo da sociedade' },
  { value: 'Huambo', label: 'sede em Angola' },
]
</script>

<template>
  <section class="border-y border-ink-900/10 bg-ink-50" aria-label="A empresa em números">
    <div class="container-brand grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
      <div
        v-for="(f, i) in facts"
        :key="f.label"
        class="flex items-baseline gap-4 lg:flex-col lg:gap-2 lg:px-10"
        :class="i > 0 ? 'lg:border-l lg:border-ink-900/10' : 'lg:pl-0'"
      >
        <CountUp
          v-if="i < 3"
          :value="Number(f.value)"
          class="font-display text-4xl text-ink-900 sm:text-5xl"
        />
        <span v-else class="font-display text-4xl text-ink-900 sm:text-5xl">{{ f.value }}</span>
        <span class="text-xs font-bold uppercase tracking-[0.18em] text-ink-500">{{ f.label }}</span>
      </div>
    </div>
  </section>
</template>

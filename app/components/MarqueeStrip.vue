<script setup lang="ts">
const { services } = useCmsContent()

const items = computed(() => services.value.map(s => s.title))
const row = computed(() => [...items.value, ...items.value])
</script>

<template>
  <div class="overflow-hidden border-y border-gold-600/30 bg-gold-500 py-3 text-[#151515]" aria-hidden="true">
    <div class="flex w-max animate-marquee items-center gap-10 hover:[animation-play-state:paused]">
      <template v-for="(item, i) in row" :key="i">
        <span class="whitespace-nowrap text-xs font-bold uppercase tracking-[0.2em]">{{ item }}</span>
        <span class="size-1.5 rotate-45 bg-ink-900/60" />
      </template>
    </div>
  </div>
</template>

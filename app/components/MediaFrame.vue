<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    slot: string
    src?: string | null
    alt: string
    ratio?: string
    tone?: 'light' | 'dark'
    caption?: boolean
    priority?: boolean
    class?: string
  }>(),
  { src: null, ratio: '16/10', tone: 'dark', caption: true, priority: false },
)

const baseURL = useRuntimeConfig().app.baseURL.replace(/\/$/, '')
const resolvedSrc = computed(() =>
  props.src && props.src.startsWith('/') && !props.src.startsWith('//')
    ? baseURL + props.src
    : props.src,
)
</script>

<template>
  <figure
    class="relative isolate overflow-hidden rounded-2xl"
    :class="[
      tone === 'dark' ? 'inverse bg-ink-900 text-paper' : 'bg-ink-100 text-ink-700',
      $props.class,
    ]"
    :style="{ aspectRatio: ratio }"
  >
    <img
      v-if="resolvedSrc"
      :src="resolvedSrc"
      :alt="alt"
      :loading="priority ? 'eager' : 'lazy'"
      :fetchpriority="priority ? 'high' : undefined"
      decoding="async"
      class="absolute inset-0 h-full w-full object-cover"
    >
    <template v-else>
      <div class="absolute inset-0" aria-hidden="true">
        <div class="absolute -right-10 -top-10 h-56 w-56 rotate-45 rounded-[2.5rem] border border-gold-500/30" />
        <div class="absolute -bottom-16 -left-10 h-64 w-64 rotate-45 rounded-[3rem] border border-gold-500/20" />
        <div class="absolute inset-0 flex items-center justify-center">
          <div class="flex h-24 w-24 rotate-45 items-center justify-center rounded-2xl border border-gold-500/50">
            <span class="-rotate-45 font-display text-5xl leading-none" :class="tone === 'dark' ? 'text-gold-500' : 'text-gold-700'">t</span>
          </div>
        </div>
      </div>
      <figcaption v-if="caption" class="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-2 p-5">
        <span class="text-[11px] font-bold uppercase tracking-[0.18em] opacity-70">{{ alt }}</span>
        <span
          class="rounded-full border px-3 py-1 text-[10px] tracking-wide"
          :class="tone === 'dark' ? 'border-paper/20 text-paper/60' : 'border-ink-900/15 text-ink-500'"
        >
          imagem a fornecer · {{ slot }}
        </span>
      </figcaption>
    </template>
  </figure>
</template>

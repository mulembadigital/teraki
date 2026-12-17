<script setup lang="ts">
const props = withDefaults(defineProps<{ inverse?: boolean; size?: 'sm' | 'md' | 'lg'; slogan?: boolean }>(), {
  inverse: false,
  size: 'md',
  slogan: false,
})

const { isDark } = useTheme()
const onDark = computed(() => props.inverse || isDark.value)
</script>

<template>
  <NuxtLink to="/" class="inline-flex flex-col items-start gap-1.5" aria-label="TERAKI — Página inicial">
    <img
      src="~/assets/brand/teraki-logo.jpg"
      alt="Logótipo TERAKI"
      width="160"
      height="44"
      class="w-auto transition-all duration-300"
      :class="[
        size === 'sm' ? 'h-9' : size === 'lg' ? 'h-14 sm:h-16' : 'h-11 sm:h-12',
        onDark || inverse ? 'logo-on-dark' : 'logo-on-light',
      ]"
    >
    <span
      v-if="slogan"
      class="text-[9px] font-bold uppercase tracking-[0.3em] transition-colors"
      :class="inverse ? 'text-paper/60' : 'text-ink-500'"
    >
      Ter emoção em sua volta
    </span>
  </NuxtLink>
</template>

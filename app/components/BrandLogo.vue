<script setup lang="ts">
const props = withDefaults(defineProps<{ inverse?: boolean; size?: 'sm' | 'md' | 'lg' }>(), {
  inverse: false,
  size: 'md',
})

const { isDark } = useTheme()
const onDark = computed(() => props.inverse || isDark.value)
</script>

<template>
  <NuxtLink to="/" class="inline-flex items-center" aria-label="TERAKI — Página inicial">
    <img
      src="~/assets/brand/teraki-logo.jpg"
      alt="Logótipo TERAKI"
      width="160"
      height="44"
      class="w-auto transition-all duration-300"
      :class="[
        size === 'sm' ? 'h-10' : size === 'lg' ? 'h-14 sm:h-[72px]' : 'h-12 sm:h-14',
        onDark ? 'logo-on-dark' : 'logo-on-light',
      ]"
    >
  </NuxtLink>
</template>

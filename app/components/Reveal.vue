<script setup lang="ts">
withDefaults(defineProps<{ delay?: number; y?: number; once?: boolean }>(), {
  delay: 0,
  y: 28,
  once: true,
})

const reduced = usePrefersReducedMotion()
</script>

<template>
  <Motion
    :initial="reduced ? false : { opacity: 0, y }"
    :while-in-view="reduced ? undefined : { opacity: 1, y: 0 }"
    :transition="{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }"
    :viewport="{ once, margin: '-60px 0px -60px 0px' }"
  >
    <slot />
  </Motion>
</template>

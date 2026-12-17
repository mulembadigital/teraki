<script setup lang="ts">
const props = withDefaults(defineProps<{ value: number; suffix?: string; duration?: number }>(), {
  suffix: '',
  duration: 1600,
})

const root = ref<HTMLElement | null>(null)
const display = ref(0)
const reduced = usePrefersReducedMotion()

onMounted(() => {
  if (reduced.value || !root.value) {
    display.value = props.value
    return
  }
  const io = new IntersectionObserver(
    (entries) => {
      if (entries[0]?.isIntersecting) {
        io.disconnect()
        animate()
      }
    },
    { threshold: 0.4 },
  )
  io.observe(root.value)
  onBeforeUnmount(() => io.disconnect())
})

function animate() {
  const start = performance.now()
  const to = props.value
  const dur = props.duration
  const tick = (now: number) => {
    const p = Math.min(1, (now - start) / dur)
    display.value = Math.round(to * (1 - Math.pow(1 - p, 3)))
    if (p < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}
</script>

<template>
  <span ref="root" class="tabular-nums">{{ display }}<span v-if="suffix">{{ suffix }}</span></span>
</template>

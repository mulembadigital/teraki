<script setup lang="ts">
withDefaults(
  defineProps<{
    title: string
    lead?: string
    as?: 'h1' | 'h2' | 'h3'
    align?: 'left' | 'center'
    tone?: 'light' | 'dark'
    size?: 'md' | 'lg'
  }>(),
  { as: 'h2', align: 'left', tone: 'light', size: 'md' },
)
</script>

<template>
  <div :class="align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'">
    <component
      :is="as"
      class="font-display font-normal leading-[1.05]"
      :class="[
        tone === 'dark' ? 'text-paper' : 'text-ink-900',
        size === 'lg' ? 'text-4xl sm:text-5xl lg:text-6xl' : 'text-3xl sm:text-4xl lg:text-5xl',
      ]"
    >
      {{ title }}
    </component>
    <p
      v-if="lead"
      class="mt-5 max-w-2xl text-base leading-relaxed sm:text-lg"
      :class="[tone === 'dark' ? 'text-ink-200/80' : 'text-ink-500', align === 'center' ? 'mx-auto' : '']"
    >
      {{ lead }}
    </p>
  </div>
</template>

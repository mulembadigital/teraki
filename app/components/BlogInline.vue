<script setup lang="ts">
defineOptions({ name: 'BlogInline' })

defineProps<{ nodes?: any[] }>()

const safeHref = (href: unknown) => {
  if (typeof href !== 'string') return undefined
  return /^(https?:|mailto:|tel:|\/)/i.test(href) ? href : undefined
}
</script>

<template>
  <template v-for="(node, i) in nodes || []" :key="i">
    <a
      v-if="node?.type === 'link' && safeHref(node.url)"
      :href="safeHref(node.url)"
      target="_blank"
      rel="noopener"
      class="text-gold-700 underline decoration-gold-500/50 underline-offset-4 hover:text-gold-800"
    >
      <BlogInline :nodes="node.children" />
    </a>
    <span
      v-else-if="node?.type === 'text'"
      :class="{
        'font-bold': node.bold,
        'italic': node.italic,
        'rounded bg-ink-900/5 px-1 py-0.5 font-mono text-sm': node.code,
        'line-through': node.strikethrough,
        'underline': node.underline,
      }"
    >{{ node.text }}</span>
    <BlogInline v-else-if="node?.children" :nodes="node.children" />
  </template>
</template>

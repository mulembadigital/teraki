<script setup lang="ts">
defineProps<{ blocks?: unknown[] }>()

function textOf(nodes: any[] = []): string {
  return nodes
    .map(node => (node?.type === 'text' ? node.text || '' : textOf(node?.children || [])))
    .join('')
}
</script>

<template>
  <div class="blog-content max-w-3xl space-y-5 text-base leading-relaxed text-ink-700 sm:text-lg">
    <template v-for="(block, i) in (blocks as any[]) || []" :key="i">
      <h2 v-if="block?.type === 'heading' && block.level === 2" class="pt-4 font-display text-3xl leading-tight text-ink-900">
        <BlogInline :nodes="block.children" />
      </h2>
      <h3 v-else-if="block?.type === 'heading' && block.level === 3" class="pt-2 font-display text-2xl leading-tight text-ink-900">
        <BlogInline :nodes="block.children" />
      </h3>
      <h4 v-else-if="block?.type === 'heading'" class="pt-2 font-display text-xl leading-snug text-ink-900">
        <BlogInline :nodes="block.children" />
      </h4>
      <p v-else-if="block?.type === 'paragraph'">
        <BlogInline :nodes="block.children" />
      </p>
      <ul v-else-if="block?.type === 'list' && block.format === 'unordered'" class="list-disc space-y-2 pl-6">
        <li v-for="(item, j) in block.children || []" :key="j">
          <BlogInline :nodes="item.children" />
        </li>
      </ul>
      <ol v-else-if="block?.type === 'list'" class="list-decimal space-y-2 pl-6">
        <li v-for="(item, j) in block.children || []" :key="j">
          <BlogInline :nodes="item.children" />
        </li>
      </ol>
      <blockquote v-else-if="block?.type === 'quote'" class="border-l-2 border-gold-500 pl-5 font-display text-xl leading-snug text-ink-900">
        <BlogInline :nodes="block.children" />
      </blockquote>
      <pre v-else-if="block?.type === 'code'" class="overflow-x-auto rounded-xl bg-ink-900 p-5 text-sm text-paper"><code>{{ textOf(block.children) }}</code></pre>
      <p v-else-if="block?.children" class="whitespace-pre-wrap">
        <BlogInline :nodes="block.children" />
      </p>
    </template>
  </div>
</template>

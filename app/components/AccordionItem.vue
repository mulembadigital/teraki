<script setup lang="ts">
import { Plus } from '@lucide/vue'

const props = withDefaults(defineProps<{ question: string; answer: string; defaultOpen?: boolean }>(), {
  defaultOpen: false,
})

const open = ref(props.defaultOpen)
const uid = useId()
</script>

<template>
  <div class="border-b border-ink-900/10">
    <h3>
      <button
        type="button"
        class="flex w-full items-center justify-between gap-6 py-5 text-left font-display text-lg text-ink-900 transition-colors hover:text-gold-700 sm:text-xl"
        :aria-expanded="open"
        :aria-controls="`faq-panel-${uid}`"
        :id="`faq-trigger-${uid}`"
        @click="open = !open"
      >
        <span>{{ question }}</span>
        <span
          class="flex size-9 shrink-0 items-center justify-center rounded-full border border-ink-900/15 text-ink-500 transition-all duration-300"
          :class="open ? 'rotate-45 border-gold-500 bg-gold-500 text-[#151515]' : ''"
        >
          <Plus class="size-4" aria-hidden="true" />
        </span>
      </button>
    </h3>
    <div
      :id="`faq-panel-${uid}`"
      role="region"
      :aria-labelledby="`faq-trigger-${uid}`"
      class="grid transition-[grid-template-rows] duration-300 ease-out"
      :style="{ gridTemplateRows: open ? '1fr' : '0fr' }"
    >
      <div class="overflow-hidden">
        <p class="max-w-3xl pb-6 pr-10 leading-relaxed text-ink-500">{{ answer }}</p>
      </div>
    </div>
  </div>
</template>

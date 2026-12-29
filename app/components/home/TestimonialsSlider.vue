<script setup lang="ts">
import { ChevronLeft, ChevronRight } from '@lucide/vue'

const { testimonials } = useCmsContent()
const index = ref(0)
const current = computed(() => testimonials.value[index.value] ?? testimonials.value[0]!)

function prev() {
  index.value = (index.value - 1 + testimonials.value.length) % testimonials.value.length
}
function next() {
  index.value = (index.value + 1) % testimonials.value.length
}
</script>

<template>
  <section class="inverse bg-ink-900 py-20 text-paper lg:py-28" aria-labelledby="testemunhos-titulo">
    <div class="container-brand grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20">
      <div>
        <p class="text-xs font-bold uppercase tracking-[0.24em] text-gold-400">Testemunhos</p>
        <h2 id="testemunhos-titulo" class="mt-4 font-display text-4xl leading-[1.05] sm:text-5xl">
          Quem trabalhou connosco.
        </h2>
        <div class="mt-8 flex gap-3">
          <button
            type="button"
            class="flex size-11 items-center justify-center rounded-full border border-paper/20 transition-colors hover:border-gold-500 hover:text-gold-400"
            aria-label="Testemunho anterior"
            @click="prev"
          >
            <ChevronLeft class="size-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            class="flex size-11 items-center justify-center rounded-full border border-paper/20 transition-colors hover:border-gold-500 hover:text-gold-400"
            aria-label="Testemunho seguinte"
            @click="next"
          >
            <ChevronRight class="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div aria-live="polite" class="relative">
        <span class="pointer-events-none absolute -top-10 left-0 font-display text-8xl leading-none text-gold-500/30" aria-hidden="true">“</span>
        <Transition
          mode="out-in"
          enter-active-class="transition duration-300 ease-out"
          enter-from-class="opacity-0 translate-y-3"
          leave-active-class="transition duration-150 ease-in"
          leave-to-class="opacity-0 -translate-y-2"
        >
          <figure :key="index">
            <blockquote class="font-display text-2xl leading-snug text-paper sm:text-3xl lg:text-4xl">
              {{ current.quote }}
            </blockquote>
            <figcaption class="mt-8 flex items-center gap-4">
              <img
                v-if="current.image?.src"
                :src="current.image.src"
                :alt="current.image.alt"
                loading="lazy"
                class="size-11 rounded-full object-cover border border-gold-500/50"
              >
              <span v-else class="flex size-11 items-center justify-center rounded-full border border-gold-500/50 font-display text-lg text-gold-400" aria-hidden="true">
                {{ current.name.charAt(0) }}
              </span>
              <span>
                <span class="block text-sm font-bold">{{ current.name }}</span>
                <span class="block text-xs uppercase tracking-[0.16em] text-paper/50">{{ current.role }}</span>
              </span>
            </figcaption>
          </figure>
        </Transition>
        <p class="mt-8 text-xs tracking-[0.2em] text-paper/60">
          {{ String(index + 1).padStart(2, '0') }} / {{ String(testimonials.length).padStart(2, '0') }}
        </p>
      </div>
    </div>
  </section>
</template>

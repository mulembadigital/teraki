<script setup lang="ts">
import type { NuxtError } from '#app'
import { ArrowLeft, Home } from '@lucide/vue'

const props = defineProps<{ error: NuxtError }>()

const code = computed(() => props.error.statusCode || 404)
</script>

<template>
  <div class="inverse flex min-h-dvh flex-col bg-ink-900 text-paper">
    <header class="container-brand flex items-center justify-between py-5">
      <BrandLogo inverse />
      <NuxtLink to="/contactos" class="text-xs font-bold uppercase tracking-[0.2em] text-paper/60 hover:text-gold-400">
        Contactos
      </NuxtLink>
    </header>

    <main class="container-brand relative flex flex-1 flex-col justify-center overflow-hidden py-16">
      <div class="pointer-events-none absolute -right-24 top-1/2 size-96 -translate-y-1/2 rotate-45 rounded-[4rem] border border-gold-500/20" aria-hidden="true" />
      <p class="text-xs font-bold uppercase tracking-[0.3em] text-gold-400">Erro {{ code }}</p>
      <h1 class="mt-4 max-w-3xl font-display text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">
        {{ code === 404 ? 'Esta página não existe.' : 'Algo não correu como esperado.' }}
      </h1>
      <p class="mt-5 max-w-xl leading-relaxed text-paper/60">
        Pode ter seguido um endereço antigo ou a página foi movida. Volte ao início ou explore os
        nossos serviços.
      </p>
      <div class="mt-9 flex flex-wrap gap-3">
        <NuxtLink to="/" class="btn-gold">
          <Home class="size-4" aria-hidden="true" />
          Início
        </NuxtLink>
        <NuxtLink to="/servicos" class="btn-outline text-paper hover:text-gold-400!">
          <ArrowLeft class="size-4" aria-hidden="true" />
          Serviços
        </NuxtLink>
      </div>
    </main>

    <footer class="border-t border-paper/10">
      <div class="container-brand py-5 text-xs text-paper/60">
        TERAKI · Ter emoção em sua volta
      </div>
    </footer>
  </div>
</template>

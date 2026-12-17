<script setup lang="ts">
useLenis()
</script>

<template>
  <div class="flex min-h-dvh flex-col">
    <a
      href="#main"
      class="sr-only z-[60] rounded-full bg-gold-500 px-5 py-2 text-sm font-bold text-[#151515] focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
    >
      Saltar para o conteúdo
    </a>
    <AppHeader />
    <main id="main" class="flex-1">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>

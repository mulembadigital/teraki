<script setup lang="ts">
import { ArrowUpRight, HelpCircle, Menu, Moon, Sun, X } from '@lucide/vue'
import { nav } from '~/data/site'

const { site } = useCmsContent()

const open = ref(false)
const route = useRoute()
const closeBtn = ref<HTMLButtonElement | null>(null)
const triggerBtn = ref<HTMLButtonElement | null>(null)
const { isDark, toggle } = useTheme()

watch(() => route.fullPath, () => (open.value = false))

watch(open, async (v) => {
  if (import.meta.client) document.documentElement.style.overflow = v ? 'hidden' : ''
  if (v) {
    await nextTick()
    closeBtn.value?.focus()
  } else {
    triggerBtn.value?.focus()
  }
})

onBeforeUnmount(() => {
  if (import.meta.client) document.documentElement.style.overflow = ''
})

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && open.value) open.value = false
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))

function trapFocus(e: KeyboardEvent) {
  if (e.key !== 'Tab') return
  const dialog = document.getElementById('menu-mobile')
  if (!dialog) return
  const focusables = dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
  if (!focusables.length) return
  const first = focusables[0]!
  const last = focusables[focusables.length - 1]!
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault()
    last.focus()
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault()
    first.focus()
  }
}

const isActive = (to: string) => (to === '/' ? route.path === '/' : route.path.startsWith(to))
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-ink-900/10 bg-paper/90 backdrop-blur-md">
    <div class="container-brand flex h-20 items-center justify-between gap-4 sm:h-24">
      <BrandLogo size="lg" />

      <nav aria-label="Navegação principal" class="hidden items-center gap-1 lg:flex">
        <NuxtLink
          v-for="item in nav"
          :key="item.to"
          :to="item.to"
          class="link-underline px-3 py-2 text-sm font-semibold text-ink-700 transition-colors hover:text-ink-900"
          :aria-current="isActive(item.to) ? 'page' : undefined"
          :class="isActive(item.to) ? 'text-ink-900' : ''"
        >
          {{ item.label }}
        </NuxtLink>
        <NuxtLink
          to="/faq"
          class="ml-1 inline-flex size-9 items-center justify-center rounded-full border border-ink-900/15 text-ink-500 transition-colors hover:border-gold-500 hover:text-gold-700"
          aria-label="Perguntas frequentes"
          title="Perguntas frequentes"
          :aria-current="isActive('/faq') ? 'page' : undefined"
          :class="isActive('/faq') ? 'border-gold-500 text-gold-700' : ''"
        >
          <HelpCircle class="size-4" aria-hidden="true" />
        </NuxtLink>
      </nav>

      <div class="flex items-center gap-2">
        <button
          type="button"
          class="inline-flex size-11 items-center justify-center rounded-full border border-ink-900/15 text-ink-700 transition-colors hover:border-gold-500 hover:text-gold-700"
          :aria-label="isDark ? 'Ativar modo claro' : 'Ativar modo escuro'"
          :aria-pressed="isDark"
          @click="toggle"
        >
          <Sun v-if="isDark" class="size-5" aria-hidden="true" />
          <Moon v-else class="size-5" aria-hidden="true" />
        </button>
        <NuxtLink to="/contactos" class="btn-gold hidden px-5! py-2.5! sm:inline-flex">
          Pedir Orçamento
          <ArrowUpRight class="size-4" aria-hidden="true" />
        </NuxtLink>
        <button
          ref="triggerBtn"
          type="button"
          class="inline-flex size-11 items-center justify-center rounded-full border border-ink-900/15 text-ink-900 transition-colors hover:border-gold-500 hover:text-gold-600 lg:hidden"
          aria-controls="menu-mobile"
          :aria-expanded="open"
          aria-label="Abrir menu de navegação"
          @click="open = !open"
        >
          <Menu v-if="!open" class="size-5" aria-hidden="true" />
          <X v-else class="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>

    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 translate-y-2"
      leave-active-class="transition duration-200 ease-in"
      leave-to-class="opacity-0 translate-y-2"
    >
      <div
        v-if="open"
        id="menu-mobile"
        role="dialog"
        aria-modal="true"
        aria-label="Menu de navegação"
        class="inverse fixed inset-0 top-20 z-40 flex flex-col overflow-y-auto bg-ink-900 text-paper sm:top-24 lg:hidden"
        @keydown="trapFocus"
      >
        <nav aria-label="Navegação móvel" class="container-brand flex flex-1 flex-col justify-center py-10">
          <ul class="space-y-1">
            <li v-for="(item, i) in [...nav, { label: 'FAQ', to: '/faq' }]" :key="item.to">
              <NuxtLink
                :to="item.to"
                class="group flex items-baseline justify-between gap-4 border-b border-paper/10 py-3 font-display text-3xl transition-colors hover:text-gold-400 sm:text-4xl"
                :class="isActive(item.to) ? 'text-gold-400' : 'text-paper'"
                :aria-current="isActive(item.to) ? 'page' : undefined"
              >
                <span class="flex items-center gap-3">
                  {{ item.label }}
                  <HelpCircle v-if="item.to === '/faq'" class="size-5 text-paper/40" aria-hidden="true" />
                </span>
                <span class="text-xs font-sans font-bold tracking-widest text-paper/40">
                  {{ String(i + 1).padStart(2, '0') }}
                </span>
              </NuxtLink>
            </li>
          </ul>

          <div class="mt-10 space-y-2 text-sm text-paper/60">
            <p>{{ site.address }}</p>
            <p>
              <a class="hover:text-gold-400" :href="`mailto:${site.email}`">{{ site.email }}</a>
              ·
              <a class="hover:text-gold-400" :href="`tel:${site.phone.replace(/\s/g, '')}`">{{ site.phone }}</a>
            </p>
          </div>
        </nav>
        <button ref="closeBtn" type="button" class="sr-only" @click="open = false">Fechar menu</button>
      </div>
    </Transition>
  </header>
</template>

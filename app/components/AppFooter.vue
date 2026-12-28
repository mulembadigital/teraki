<script setup lang="ts">
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from '@lucide/vue'
import { nav } from '~/data/site'

const { site, services } = useCmsContent()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="inverse bg-ink-900 text-paper">
    <div class="container-brand grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:py-20">
      <div class="space-y-5">
        <BrandLogo inverse />
        <p class="max-w-xs text-sm leading-relaxed text-paper/60">
          Construção, fiscalização, projetos e serviços em {{ site.city }}, Angola.
        </p>
        <ul class="flex gap-4 text-sm">
          <li v-for="s in site.socials" :key="s.label">
            <a
              :href="s.href"
              class="inline-flex items-center gap-1 text-paper/60 transition-colors hover:text-gold-400"
              :aria-label="`TERAKI no ${s.label}`"
            >
              {{ s.label }}
              <ArrowUpRight class="size-3.5" aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>

      <nav aria-label="Navegação do rodapé">
        <h2 class="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-paper/60">Navegar</h2>
        <ul class="space-y-2.5 text-sm">
          <li v-for="item in nav" :key="item.to">
            <NuxtLink :to="item.to" class="text-paper/70 transition-colors hover:text-gold-400">
              {{ item.label }}
            </NuxtLink>
          </li>
          <li>
            <NuxtLink to="/faq" class="text-paper/70 transition-colors hover:text-gold-400">
              FAQ
            </NuxtLink>
          </li>
          <li>
            <NuxtLink to="/privacidade" class="text-paper/70 transition-colors hover:text-gold-400">
              Política de Privacidade
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <div>
        <h2 class="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-paper/60">Serviços</h2>
        <ul class="space-y-2.5 text-sm">
          <li v-for="s in services.slice(0, 5)" :key="s.slug">
            <NuxtLink :to="`/servicos/${s.slug}`" class="text-paper/70 transition-colors hover:text-gold-400">
              {{ s.shortTitle }}
            </NuxtLink>
          </li>
          <li>
            <NuxtLink to="/servicos" class="font-semibold text-gold-400 hover:text-gold-300">
              Ver todos os {{ services.length }} serviços
            </NuxtLink>
          </li>
        </ul>
      </div>

      <div>
        <h2 class="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-paper/60">Contactos</h2>
        <ul class="space-y-3.5 text-sm text-paper/70">
          <li class="flex gap-3">
            <MapPin class="mt-0.5 size-4 shrink-0 text-gold-500" aria-hidden="true" />
            <span>{{ site.address }}</span>
          </li>
          <li class="flex gap-3">
            <Phone class="mt-0.5 size-4 shrink-0 text-gold-500" aria-hidden="true" />
            <a :href="`tel:${site.phone.replace(/\s/g, '')}`" class="hover:text-gold-400">{{ site.phone }}</a>
          </li>
          <li class="flex gap-3">
            <Mail class="mt-0.5 size-4 shrink-0 text-gold-500" aria-hidden="true" />
            <a :href="`mailto:${site.email}`" class="hover:text-gold-400">{{ site.email }}</a>
          </li>
          <li class="flex gap-3">
            <Clock class="mt-0.5 size-4 shrink-0 text-gold-500" aria-hidden="true" />
            <span>{{ site.hours }}</span>
          </li>
        </ul>
      </div>
    </div>

    <div class="border-t border-paper/10">
      <div class="container-brand flex flex-col gap-3 py-6 text-xs text-paper/60 sm:flex-row sm:items-center sm:justify-between">
        <p>© {{ year }} {{ site.legalName }}. Todos os direitos reservados.</p>
        <p>Feito com emoção em {{ site.city }} · Angola</p>
      </div>
    </div>
  </footer>
</template>

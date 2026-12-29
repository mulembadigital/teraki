<script setup lang="ts">
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone, Send } from '@lucide/vue'

const { services, site } = useCmsContent()
const siteUrl = String(useRuntimeConfig().public.siteUrl || 'https://teraki.org').replace(/\/$/, '')

usePageSeo({
  title: 'Contactos',
  description:
    'Contacte a TERAKI em Huambo: formulário de orçamento, telefone, WhatsApp, e-mail e morada.',
  breadcrumbs: [
    { name: 'Início', path: '/' },
    { name: 'Contactos', path: '/contactos' },
  ],
  schema: computed(() => ({
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contactos · TERAKI',
    url: `${siteUrl}/contactos`,
    mainEntity: { '@id': `${siteUrl}/#organization` },
  })),
})

const form = reactive({ nome: '', email: '', telefone: '', empresa: '', servico: '', mensagem: '' })
const errors = reactive<Record<string, string>>({})
const sent = ref(false)
const successRef = ref<HTMLElement | null>(null)

const wa = computed(() => `https://wa.me/${site.value.whatsapp.replace(/\D/g, '')}`)

function validate() {
  for (const k of Object.keys(errors)) delete errors[k]
  if (form.nome.trim().length < 2) errors.nome = 'Indique o seu nome.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'Indique um e-mail válido.'
  if (!form.servico) errors.servico = 'Escolha o serviço pretendido.'
  if (form.mensagem.trim().length < 10) errors.mensagem = 'Descreva o pedido com pelo menos 10 caracteres.'
  return Object.keys(errors).length === 0
}

async function submit() {
  if (!validate()) {
    await nextTick()
    document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
    return
  }
  sent.value = true
  await nextTick()
  successRef.value?.focus()
}

function reset() {
  Object.assign(form, { nome: '', email: '', telefone: '', empresa: '', servico: '', mensagem: '' })
  sent.value = false
}

const inputClass =
  'w-full rounded-xl border border-ink-900/15 bg-white px-4 py-3 text-sm text-ink-900 outline-none transition-colors placeholder:text-ink-500 focus:border-gold-500 aria-[invalid=true]:border-red-600'
</script>

<template>
  <div>
    <PageHero
      title="Falamos a mesma língua."
      lead="Peça um orçamento, tire uma dúvida ou convide-nos para uma visita. Respondemos em dia útil."
    />

    <section class="bg-paper py-16 lg:py-20" aria-labelledby="form-titulo">
      <div class="container-brand grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <div>
          <h2 id="form-titulo" class="font-display text-3xl leading-tight sm:text-4xl">Pedir orçamento.</h2>
          <p class="mt-3 max-w-xl text-sm leading-relaxed text-ink-500">
            Campos com <span aria-hidden="true" class="text-gold-700">*</span> são obrigatórios. Quanto
            mais detalhe, melhor a resposta.
          </p>

          <div
            v-if="sent"
            ref="successRef"
            tabindex="-1"
            role="status"
            class="mt-8 rounded-2xl border border-gold-500/50 bg-gold-50 p-8 outline-none"
          >
            <CheckCircle2 class="size-10 text-gold-700" aria-hidden="true" />
            <h3 class="mt-4 font-display text-2xl text-ink-900">Mensagem registada.</h3>
            <p class="mt-2 max-w-md text-sm leading-relaxed text-ink-600">
              Obrigado, {{ form.nome.split(' ')[0] }}. Este formulário está pronto a ligar ao canal
              de e-mail da empresa na publicação do site.
            </p>
            <button type="button" class="btn-outline mt-6 text-sm" @click="reset">
              Enviar outra mensagem
            </button>
          </div>

          <form v-else class="mt-8 grid gap-5 sm:grid-cols-2" novalidate @submit.prevent="submit">
            <div>
              <label for="nome" class="mb-1.5 block text-sm font-bold text-ink-700">Nome *</label>
              <input
                id="nome"
                v-model="form.nome"
                :class="inputClass"
                :aria-invalid="!!errors.nome"
                :aria-describedby="errors.nome ? 'erro-nome' : undefined"
                autocomplete="name"
                placeholder="O seu nome"
              >
              <p v-if="errors.nome" id="erro-nome" class="mt-1.5 text-xs font-semibold text-red-700">{{ errors.nome }}</p>
            </div>

            <div>
              <label for="email" class="mb-1.5 block text-sm font-bold text-ink-700">E-mail *</label>
              <input
                id="email"
                v-model="form.email"
                type="email"
                :class="inputClass"
                :aria-invalid="!!errors.email"
                :aria-describedby="errors.email ? 'erro-email' : undefined"
                autocomplete="email"
                placeholder="nome@empresa.co.ao"
              >
              <p v-if="errors.email" id="erro-email" class="mt-1.5 text-xs font-semibold text-red-700">{{ errors.email }}</p>
            </div>

            <div>
              <label for="telefone" class="mb-1.5 block text-sm font-bold text-ink-700">Telefone</label>
              <input
                id="telefone"
                v-model="form.telefone"
                type="tel"
                :class="inputClass"
                autocomplete="tel"
                placeholder="+244 ..."
              >
            </div>

            <div>
              <label for="empresa" class="mb-1.5 block text-sm font-bold text-ink-700">Empresa / instituição</label>
              <input id="empresa" v-model="form.empresa" :class="inputClass" autocomplete="organization" placeholder="Opcional">
            </div>

            <div class="sm:col-span-2">
              <label for="servico" class="mb-1.5 block text-sm font-bold text-ink-700">Serviço pretendido *</label>
              <select
                id="servico"
                v-model="form.servico"
                :class="inputClass"
                :aria-invalid="!!errors.servico"
                :aria-describedby="errors.servico ? 'erro-servico' : undefined"
              >
                <option value="" disabled>Escolha um serviço</option>
                <option v-for="s in services" :key="s.slug" :value="s.title">{{ s.title }}</option>
                <option value="Outro">Outro / não tenho a certeza</option>
              </select>
              <p v-if="errors.servico" id="erro-servico" class="mt-1.5 text-xs font-semibold text-red-700">{{ errors.servico }}</p>
            </div>

            <div class="sm:col-span-2">
              <label for="mensagem" class="mb-1.5 block text-sm font-bold text-ink-700">Mensagem *</label>
              <textarea
                id="mensagem"
                v-model="form.mensagem"
                rows="5"
                :class="inputClass"
                :aria-invalid="!!errors.mensagem"
                :aria-describedby="errors.mensagem ? 'erro-mensagem' : undefined"
                placeholder="Descreva o projeto, a localização e o prazo desejado…"
              />
              <p v-if="errors.mensagem" id="erro-mensagem" class="mt-1.5 text-xs font-semibold text-red-700">{{ errors.mensagem }}</p>
            </div>

            <div class="flex flex-wrap items-center gap-4 sm:col-span-2">
              <button type="submit" class="btn-gold">
                Enviar pedido
                <Send class="size-4" aria-hidden="true" />
              </button>
              <p class="text-xs text-ink-500">Sem spam. Os seus dados são usados apenas para responder.</p>
            </div>
          </form>
        </div>

        <aside aria-labelledby="dados-titulo" class="h-max">
          <h2 id="dados-titulo" class="font-display text-2xl">Dados de contacto.</h2>
          <ul class="mt-6 space-y-3">
            <li class="flex gap-4 border border-ink-900/10 bg-white/60 p-5">
              <MapPin class="mt-0.5 size-5 shrink-0 text-gold-600" aria-hidden="true" />
              <div>
                <p class="text-xs font-bold uppercase tracking-[0.16em] text-ink-500">Morada</p>
                <p class="mt-1 text-sm leading-relaxed text-ink-700">{{ site.address }}</p>
              </div>
            </li>
            <li class="flex gap-4 border border-ink-900/10 bg-white/60 p-5">
              <Phone class="mt-0.5 size-5 shrink-0 text-gold-600" aria-hidden="true" />
              <div>
                <p class="text-xs font-bold uppercase tracking-[0.16em] text-ink-500">Telefone</p>
                <a :href="`tel:${site.phone.replace(/\s/g, '')}`" class="mt-1 block text-sm text-ink-700 hover:text-gold-700">{{ site.phone }}</a>
              </div>
            </li>
            <li class="flex gap-4 border border-ink-900/10 bg-white/60 p-5">
              <MessageCircle class="mt-0.5 size-5 shrink-0 text-gold-600" aria-hidden="true" />
              <div>
                <p class="text-xs font-bold uppercase tracking-[0.16em] text-ink-500">WhatsApp</p>
                <a :href="wa" target="_blank" rel="noopener" class="mt-1 block text-sm text-ink-700 hover:text-gold-700">{{ site.whatsapp }}</a>
              </div>
            </li>
            <li class="flex gap-4 border border-ink-900/10 bg-white/60 p-5">
              <Mail class="mt-0.5 size-5 shrink-0 text-gold-600" aria-hidden="true" />
              <div>
                <p class="text-xs font-bold uppercase tracking-[0.16em] text-ink-500">E-mail</p>
                <a :href="`mailto:${site.email}`" class="mt-1 block text-sm text-ink-700 hover:text-gold-700">{{ site.email }}</a>
              </div>
            </li>
            <li class="flex gap-4 border border-ink-900/10 bg-white/60 p-5">
              <Clock class="mt-0.5 size-5 shrink-0 text-gold-600" aria-hidden="true" />
              <div>
                <p class="text-xs font-bold uppercase tracking-[0.16em] text-ink-500">Horário</p>
                <p class="mt-1 text-sm text-ink-700">{{ site.hours }}</p>
              </div>
            </li>
          </ul>
        </aside>
      </div>
    </section>

    <section class="border-t border-ink-900/10" aria-labelledby="mapa-titulo">
      <div class="container-brand py-10">
        <h2 id="mapa-titulo" class="font-display text-2xl">Onde estamos.</h2>
        <p class="mt-1 text-sm text-ink-500">{{ site.address }}</p>
      </div>
      <div class="h-[380px] w-full border-t border-ink-900/10">
        <iframe
          title="Mapa de Huambo, Angola"
          class="h-full w-full grayscale-[35%]"
          loading="lazy"
          src="https://www.openstreetmap.org/export/embed.html?bbox=15.700%2C-12.800%2C15.780%2C-12.750&layer=mapnik&marker=-12.7761%2C15.7392"
        />
      </div>
      <div class="container-brand py-4">
        <a
          href="https://www.openstreetmap.org/?mlat=-12.7761&mlon=15.7392#map=14/-12.7761/15.7392"
          target="_blank"
          rel="noopener"
          class="text-sm font-semibold text-ink-500 hover:text-gold-700"
        >
          Abrir mapa completo ↗
        </a>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const { faqs } = useCmsContent()

usePageSeo({
  title: 'Perguntas Frequentes',
  description: 'Dúvidas comuns sobre orçamentos, prazos, fiscalização, estágios e alimentação escolar na TERAKI.',
  breadcrumbs: [
    { name: 'Início', path: '/' },
    { name: 'Perguntas Frequentes', path: '/faq' },
  ],
  schema: computed(() => ({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.value.map(f => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  })),
})
</script>

<template>
  <div>
    <PageHero
      title="Perguntas frequentes."
      lead="Respostas rápidas às dúvidas que mais nos chegam. Se não encontrar a sua, fale connosco."
    />

    <section class="bg-paper py-16 lg:py-20">
      <div class="container-brand grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <div class="lg:sticky lg:top-28 lg:h-max">
          <h2 class="font-display text-2xl leading-tight">Ainda com dúvidas?</h2>
          <p class="mt-3 max-w-sm text-sm leading-relaxed text-ink-500">
            Escreva-nos. Respondemos normalmente no mesmo dia útil.
          </p>
          <NuxtLink to="/contactos" class="btn-dark mt-5 text-sm">Contactar</NuxtLink>
        </div>
        <div class="border-t border-ink-900/10">
          <AccordionItem
            v-for="(f, i) in faqs"
            :key="f.question"
            :question="f.question"
            :answer="f.answer"
            :default-open="i === 0"
          />
        </div>
      </div>
    </section>

    <CtaBanner />
  </div>
</template>

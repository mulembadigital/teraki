<script setup lang="ts">
import { services } from '~/data/services'

useSeoMeta({
  title: 'Serviços',
  description:
    'Os oito serviços da TERAKI: fiscalização de obras, construção, estudos e projetos, formação e estágios, alimentação escolar, restauração, manutenção de edifícios e acabamentos e decoração.',
})
</script>

<template>
  <div>
    <PageHero
      title="Serviços que constroem e cuidam."
      lead="Oito áreas de atuação, cada uma com página própria: o que entregamos, como trabalhamos e para quem."
    />

    <section class="bg-paper py-16 lg:py-20" aria-labelledby="lista-servicos">
      <h2 id="lista-servicos" class="sr-only">Todos os serviços</h2>
      <div class="container-brand grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <ServiceCard v-for="(s, i) in services" :key="s.slug" :service="s" :index="i" class="sm:last:col-span-2 lg:last:col-span-1" />
      </div>
    </section>

    <CtaBanner
      title="Não encontrou o que procura?"
      text="Temos uma lista larga de competências registadas. Diga-nos o que precisa e confirmamos se podemos ajudar."
    />
  </div>
</template>

<script setup lang="ts">
const { site } = useCmsContent()

usePageSeo({
  title: 'Política de Privacidade',
  description: 'Como a TERAKI recolhe, usa e protege os dados pessoais enviados através deste site.',
  breadcrumbs: [
    { name: 'Início', path: '/' },
    { name: 'Política de Privacidade', path: '/privacidade' },
  ],
})
</script>

<template>
  <div>
    <PageHero
      title="Política de Privacidade."
      lead="Resumo curto: só usamos os dados que nos envia para lhe responder. Sem venda de dados, sem publicidade."
    />

    <section class="bg-paper py-16">
      <div class="container-brand prose-brand max-w-3xl">
        <h2>1. Responsável pelo tratamento</h2>
        <p>
          {{ site.legalName }}, com sede em {{ site.address }}, é responsável pelos dados pessoais
          tratados neste site.
        </p>

        <h2>2. Que dados recolhemos</h2>
        <ul>
          <li>Dados que submete no formulário de contacto: nome, e-mail, telefone, empresa e mensagem.</li>
          <li>Dados técnicos anónimos do carregamento das páginas, quando existirem serviços de análise.</li>
        </ul>

        <h2>3. Para que fins</h2>
        <ul>
          <li>Responder a pedidos de orçamento e de informação.</li>
          <li>Gerir candidaturas a vagas e estágios.</li>
          <li>Cumprir obrigações legais aplicáveis em Angola.</li>
        </ul>

        <h2>4. Conservação</h2>
        <p>
          Conservamos os dados apenas durante o tempo necessário à resposta e ao acompanhamento do
          pedido, ou pelo prazo legal aplicável.
        </p>

        <h2>5. Partilha</h2>
        <p>
          Não vendemos dados pessoais. A partilha ocorre apenas com prestadores que apoiam a operação
          do site ou quando exigido por lei.
        </p>

        <h2>6. Os seus direitos</h2>
        <p>
          Pode pedir acesso, correção ou eliminação dos seus dados. Basta escrever para
          <a class="text-gold-700 underline" :href="`mailto:${site.email}`">{{ site.email }}</a>.
        </p>

        <h2>7. Cookies</h2>
        <p>
          Este site não usa cookies publicitários. Se forem introduzidas ferramentas de análise,
          esta página será atualizada.
        </p>
      </div>
    </section>
  </div>
</template>

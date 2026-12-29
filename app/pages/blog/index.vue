<script setup lang="ts">
const { posts } = useCmsContent()
const siteUrl = String(useRuntimeConfig().public.siteUrl || 'https://teraki.org').replace(/\/$/, '')

usePageSeo({
  title: 'Blog',
  description: 'Novidades, obras e conhecimentos da TERAKI sobre construção, fiscalização, projetos e serviços em Angola.',
  breadcrumbs: [
    { name: 'Início', path: '/' },
    { name: 'Blog', path: '/blog' },
  ],
  schema: computed(() => ({
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Blog TERAKI',
    url: `${siteUrl}/blog`,
    inLanguage: 'pt-AO',
    publisher: { '@id': `${siteUrl}/#organization` },
    blogPost: posts.value.map(p => ({
      '@type': 'BlogPosting',
      headline: p.title,
      description: p.excerpt || undefined,
      datePublished: p.publishedAt || undefined,
      url: `${siteUrl}/blog/${p.slug}`,
      image: p.cover?.src || undefined,
    })),
  })),
})
</script>

<template>
  <div>
    <PageHero
      title="Blog."
      lead="Novidades, obras e ideias da TERAKI. Histórias de construção, fiscalização, formação e serviços em Huambo e Angola."
    />

    <section class="bg-paper py-16 lg:py-20" aria-labelledby="artigos-titulo">
      <div class="container-brand">
        <h2 id="artigos-titulo" class="sr-only">Artigos do blog</h2>

        <div v-if="posts.length" class="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <NuxtLink
            v-for="post in posts"
            :key="post.id"
            :to="`/blog/${post.slug}`"
            class="group flex h-full flex-col border border-ink-900/10 bg-paper transition-colors hover:border-gold-500/60"
          >
            <MediaFrame
              :slot="post.cover?.slot || 'blog-cover'"
              :src="post.cover?.src || null"
              :alt="post.cover?.alt || post.title"
              ratio="16/10"
              class="rounded-none!"
            />
            <article class="flex flex-1 flex-col gap-3 p-6">
              <p class="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-gold-700">
                <span v-if="post.category">{{ post.category }}</span>
                <span v-if="post.category && post.publishedAt" aria-hidden="true">·</span>
                <time v-if="post.publishedAt" :datetime="post.publishedAt">{{ formatDate(post.publishedAt) }}</time>
              </p>
              <h3 class="font-display text-2xl leading-snug text-ink-900 transition-colors group-hover:text-gold-700">
                {{ post.title }}
              </h3>
              <p v-if="post.excerpt" class="text-sm leading-relaxed text-ink-500">{{ post.excerpt }}</p>
              <span class="mt-auto inline-flex items-center gap-2 pt-3 text-xs font-bold uppercase tracking-[0.16em] text-ink-900">
                Ler artigo
                <span class="h-px w-8 bg-gold-500 transition-all duration-300 group-hover:w-12" aria-hidden="true" />
              </span>
            </article>
          </NuxtLink>
        </div>

        <p v-else class="border-y border-ink-900/10 py-12 text-center text-ink-500">
          Ainda não há artigos publicados. Volte em breve.
        </p>
      </div>
    </section>

    <CtaBanner />
  </div>
</template>

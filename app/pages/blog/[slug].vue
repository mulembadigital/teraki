<script setup lang="ts">
import { ArrowLeft } from '@lucide/vue'

const { posts } = useCmsContent()
const route = useRoute()
const post = computed(() => posts.value.find(p => p.slug === String(route.params.slug)))

if (!post.value) {
  throw createError({ statusCode: 404, statusMessage: 'Artigo não encontrado' })
}

const siteUrl = String(useRuntimeConfig().public.siteUrl || 'https://teraki.org').replace(/\/$/, '')

usePageSeo({
  title: computed(() => post.value?.title || 'Blog'),
  description: computed(() => post.value?.excerpt || ''),
  image: computed(() => post.value?.cover?.src),
  type: 'article',
  publishedTime: computed(() => post.value?.publishedAt),
  author: computed(() => post.value?.author),
  breadcrumbs: computed(() => [
    { name: 'Início', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: post.value?.title || '', path: `/blog/${post.value?.slug || ''}` },
  ]),
  schema: computed(() =>
    post.value
      ? {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.value.title,
          description: post.value.excerpt || undefined,
          datePublished: post.value.publishedAt || undefined,
          dateModified: post.value.publishedAt || undefined,
          author: { '@type': 'Organization', name: post.value.author || 'TERAKI', url: siteUrl },
          publisher: { '@id': `${siteUrl}/#organization` },
          mainEntityOfPage: { '@type': 'WebPage', '@id': `${siteUrl}/blog/${post.value.slug}` },
          image: post.value.cover?.src || undefined,
          articleSection: post.value.category || undefined,
          inLanguage: 'pt-AO',
        }
      : null,
  ),
})
</script>

<template>
  <div v-if="post">
    <section class="inverse relative overflow-hidden border-b border-paper/10 bg-ink-900 text-paper">
      <div class="container-brand py-14 sm:py-18 lg:py-20">
        <NuxtLink
          to="/blog"
          class="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-paper/60 transition-colors hover:text-gold-400"
        >
          <ArrowLeft class="size-4" aria-hidden="true" />
          Blog
        </NuxtLink>
        <div class="mt-6 max-w-4xl">
          <p class="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-gold-400">
            <span v-if="post.category">{{ post.category }}</span>
            <span v-if="post.category && post.publishedAt" aria-hidden="true">·</span>
            <time v-if="post.publishedAt" :datetime="post.publishedAt">{{ formatDate(post.publishedAt) }}</time>
          </p>
          <h1 class="mt-4 font-display text-4xl leading-[1.02] sm:text-5xl lg:text-6xl">{{ post.title }}</h1>
          <p v-if="post.excerpt" class="mt-6 max-w-2xl text-base leading-relaxed text-paper/70 sm:text-lg">{{ post.excerpt }}</p>
          <p v-if="post.author" class="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-paper/50">
            Por {{ post.author }}
          </p>
        </div>
      </div>
    </section>

    <section v-if="post.cover?.src" class="bg-paper pt-10 lg:pt-14">
      <div class="container-brand">
        <MediaFrame :slot="post.cover.slot" :src="post.cover.src" :alt="post.cover.alt" ratio="21/9" priority />
      </div>
    </section>

    <article class="bg-paper py-12 lg:py-16">
      <div class="container-brand">
        <BlogContent :blocks="post.content" />
        <div class="mt-12 border-t border-ink-900/10 pt-8">
          <NuxtLink to="/blog" class="btn-outline text-sm">
            <ArrowLeft class="size-4" aria-hidden="true" />
            Voltar ao blog
          </NuxtLink>
        </div>
      </div>
    </article>

    <CtaBanner />
  </div>
</template>

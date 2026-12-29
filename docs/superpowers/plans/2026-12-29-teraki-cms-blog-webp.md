# TERAKI CMS — Testemunhos, Sócios, Blog e WebP — Implementation Plan

> **For agentic workers:** Execute inline, task by task, verifying each stage.

**Goal:** Adicionar imagens a testemunhos e sócios, blog gerido no Strapi e conversão automática de imagens para WebP com redução de dimensões e peso.

**Architecture:** Strapi v5 content types + extensão do plugin upload para WebP; Nuxt consome os novos conteúdos via `useCms` com fallback estático; blog usa editor rich text (blocks) e renderizador Vue próprio.

**Tech Stack:** Strapi 5.67, PostgreSQL, Sharp, Nuxt 4, Vue 3, TypeScript.

---

### Task 1: Content types e seed

**Files:**
- Modify: `strapi/src/api/testimonial/content-types/testimonial/schema.json`
- Create: `strapi/src/api/partner/...`, `strapi/src/api/post/...`
- Modify: `strapi/src/index.ts`, `strapi/seed/content.json`

- [x] Adicionar `image` a `testimonial`.
- [x] Criar content types `partner` e `post`.
- [x] Adicionar seed de sócios e artigo inicial, permissões públicas e UIDs no dispatch.

### Task 2: Conversão WebP

**Files:**
- Create: `strapi/src/utils/webp.ts`
- Create: `strapi/src/extensions/upload/strapi-server.ts`
- Modify: `strapi/src/index.ts`

- [x] Criar utilitário Sharp (qualidade 80, lado máximo 1920, sem ampliar).
- [x] Estender `image-manipulation.optimize`/`isOptimizableImage` para novos uploads.
- [x] Migração única idempotente de ficheiros existentes com atualização de DB/URLs/formats.
- [x] Testar upload local JPEG/PNG grande e verificar WebP, dimensões e tamanho menor.

### Task 3: Frontend Nuxt

**Files:**
- Modify: `app/data/site.ts`, `app/data/testimonials.ts`, `app/data/projects.ts` (tipos existentes)
- Create: `app/data/partners.ts`, `app/data/posts.ts`
- Modify: `app/composables/useCms.ts`
- Modify: `app/pages/quem-somos.vue`, `app/components/home/TestimonialsSlider.vue`
- Create: `app/components/BlogInline.vue`, `app/components/BlogContent.vue`
- Create: `app/pages/blog/index.vue`, `app/pages/blog/[slug].vue`

- [x] Mapear testemunhos com imagem, sócios e posts no `useCms`.
- [x] Mostrar imagens em testemunhos e sócios com fallback.
- [x] Adicionar link Blog à navegação e páginas `/blog` + `/blog/[slug]`.
- [x] Renderizar blocks com componente seguro.

### Task 4: Verificação

- [x] `npm run typecheck`
- [x] `strapi` `tsc --noEmit`
- [x] `npm run generate` com e sem CMS
- [x] Verificar rotas `/blog`, `/blog/[slug]`, sócios e testemunhos
- [x] Confirmar conversão WebP e redução de tamanho

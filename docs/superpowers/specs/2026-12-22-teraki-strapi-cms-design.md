# TERAKI CMS (Strapi) — Design

Data: 2026-12-22
Estado: aprovado pelo cliente ("doo it e implemente no vps")

## Objetivo

Gerir todo o conteúdo do site TERAKI num CMS headless (Strapi 5) alojado no VPS do cliente, mantendo o site estático no GitHub Pages. Publicar no CMS regenera e republica o site automaticamente.

## Arquitetura

```
Strapi 5 (CMS) ──lifecycle hook──▶ GitHub repository_dispatch ──▶ GitHub Actions ──▶ GitHub Pages
   │                                                                     ▲
   └── REST API (leitura pública) ◀── build (npm run generate) ─────────┘
```

- **Strapi 5.67** + **PostgreSQL**, ambos em containers no Coolify (`painel.mulemba.digital`), servidor `localhost` (o próprio VPS).
- **Frontend:** Nuxt 4 com `@nuxtjs/strapi` (módulo oficial, Nuxt ≥ 3.7), consumido em build time com `useStrapi<T>()` dentro de `useAsyncData`.
- **Fallback:** se a API do Strapi falhar durante o build, o site usa os dados estáticos atuais e o build não falha.
- **Rebuild automático:** lifecycle global no Strapi (`afterCreate/afterUpdate/afterDelete`) faz `POST /repos/:owner/:repo/dispatches` com `event_type=strapi-publish` (debounce de 60 s). O workflow `deploy-pages.yml` aceita `repository_dispatch`.

## Modelo de conteúdo (Strapi)

Draft & Publish ativo em todas as coleções.

| Tipo | Campos |
|---|---|
| `sector` | name, slug, order, projects (relação) |
| `service` | title, shortTitle, slug, icon, summary, intro, deliverables (comp. repetível), process (comp. repetível), image (media), order |
| `project` | title, slug, sector (relação manyToOne), location, year, summary, body (parágrafos), scope (lista), image, detail1, detail2, featured, order |
| `job` | title, slug, location, type (enum), department, summary, requirements, deadline, isOpen |
| `faq` | question, answer, category, order |
| `testimonial` | quote, author, role, order |
| `site-setting` (single) | name, legalName, tagline, city, province, address, phone, whatsapp, email, hours, domain, socials |

Componentes: `shared.list-item`, `shared.process-step`, `shared.paragraph`, `shared.social-link`.

Conteúdo inicial (seed idempotente em `src/index.ts`, a partir de `seed/content.json` e `seed/images/`): 6 sectores, 8 serviços, 6 projetos, 3 vagas, 8 FAQ, 3 testemunhos e configurações do site. As imagens são importadas para a Media Library pelo serviço de upload.

## Permissões e segurança

- Role **pública** do plugin users-permissions recebe `find`/`findOne` nos content types (conteúdo publicado apenas). Não há token no frontend.
- Painel de admin privado com RBAC do Strapi; sem registo público.
- Segredos do Strapi (`APP_KEYS`, `ADMIN_JWT_SECRET`, salts, `DATABASE_*`, `GITHUB_DISPATCH_TOKEN`) apenas em variáveis do Coolify.
- `GITHUB_DISPATCH_TOKEN` é um token do próprio utilizador (gh CLI) guardado no servidor, nunca no repositório.

## Infraestrutura (Coolify)

- Projeto **TERAKI** no Coolify.
- **PostgreSQL** (standalone, rede privada) com backups agendados.
- **Aplicação Strapi**: deploy do repositório público `mulembadigital/teraki`, branch `main`, base directory `/strapi`, Dockerfile `/strapi/Dockerfile`, porta `1337`, domínio `https://teraki-cms.2.25.21.126.sslip.io` (TLS Let’s Encrypt via Traefik; substituível por domínio próprio depois).
- Volume persistente em `/opt/app/public/uploads` para os media.

## Nuxt (frontend)

- `@nuxtjs/strapi` com `url: process.env.STRAPI_URL`, `prefix: '/api'`.
- `app/data/cms.ts`: funções tipadas que chamam `useStrapi`, mapeiam para os tipos existentes e caem nos dados estáticos em caso de erro.
- Rotas dinâmicas (`/servicos/[slug]`, `/portefolio/[id]`) continuam pré-renderizadas via hook `prerender:routes` com slugs do Strapi.

## Erros e testes

- Build nunca falha por Strapi indisponível (fallback + warning).
- Testes: build local com e sem Strapi; `npm run typecheck`; QA das rotas no navegador; smoke test do dispatch (publicar → run do GitHub Actions).

## Fora de âmbito

i18n, storage S3 para media, pré-visualização, área de clientes, comentários, analytics.

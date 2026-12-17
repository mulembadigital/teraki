# TERAKI Corporate Website — Design Spec

- **Date:** 2026-12-17
- **Status:** Approved by user (with image-workflow amendment)
- **Company:** TERAKI – Comércio, Serviços e Arquitetura, Lda · Huambo, Angola
- **Stack:** Nuxt 4 (SSG) · Tailwind CSS v4 · Lucide Icons · Motion for Vue · Lenis

## 1. Goals

A premium, modern, ultra-interactive corporate website that:

1. Presents TERAKI's eight service lines clearly, with a dedicated page per service.
2. Builds trust (about, leadership, numbers, portfolio, FAQ, careers).
3. Is fully accessible (WCAG AA), keyboard navigable and respects `prefers-reduced-motion`.
4. Ships as a fast static site (`nuxt generate`) with content editable in typed data files.
5. Uses branded placeholders now; real photography supplied by the user later slots in without code changes beyond setting `src` paths.

## 2. Non-goals

- No CMS, backend, auth or payments. The contact form is UI-complete and ready to wire to an external endpoint.
- No multi-language (site is Portuguese/Angola only).
- No real project photography at build time (user provides it later).

## 3. Audience

Public/institutional clients, private developers, schools and municipalities in Angola, plus partners looking for construction, supervision, design and facility services.

## 4. Information architecture

| Route | Purpose |
|---|---|
| `/` | Home: immersive hero, services highlight, numbers, featured projects, testimonials, CTA |
| `/quem-somos` | Story, mission, values, leadership (Álvaro Calunga · Euclides Chienco), differentiators |
| `/servicos` | Index of the 8 services |
| `/servicos/[slug]` | 8 dedicated pages (see data model) |
| `/portefolio` | Filterable project grid + case-study blocks |
| `/carreiras` | Open roles + spontaneous application |
| `/faq` | Accordion Q&A |
| `/contactos` | Form, Huambo map, contact details |
| `/privacidade` | Privacy policy |
| `error.vue` | Branded 404 |

Service slugs: `fiscalizacao-de-obras`, `construcao-de-obras`, `estudos-e-projetos`, `formacao-e-estagios`, `alimentacao-escolar`, `restauracao`, `manutencao-de-edificios`, `acabamentos-e-decoracao`.

## 5. Visual identity

- **Palette (from logo):** gold `#C6A046` (accent), charcoal `#151515` (dark surfaces), warm white `#FAF7F0` (light surfaces), plus neutral tints. AA contrast enforced.
- **Motifs:** the logo's diamond outline and monogram "t", oversized geometry, thin gold rules.
- **Typography:** display serif (Fraunces) for headlines, Manrope for UI/body.
- **Layout:** editorial, generous whitespace, alternating dark/light sections, large imagery.
- **Logo:** `assets/` original copied to `public/brand/teraki-logo.jpg` (white-background asset), rendered with a rounded white card when placed on dark surfaces.

## 6. Interaction & motion

- Lenis smooth scrolling (disabled under reduced motion).
- Motion for Vue: page transitions, scroll reveals, staggered lists, animated counters, hero parallax.
- Lucide icons across navigation, services, contact and footer.
- Micro-interactions: magnetic buttons, underline links, card hover lifts, marquee strip.
- No heavy 3D; effects stay performant (transform/opacity only).

## 7. Accessibility

Semantic landmarks, skip link, visible focus rings, ARIA for menus/accordions/dialogs, labelled form fields with inline errors, alt text strategy for placeholders and future images, contrast AA, reduced-motion support, keyboard-tested.

## 8. Content model (`app/data/`)

- `site.ts` — company info, contact placeholders (phone, email, WhatsApp, socials, address), nav, footer.
- `services.ts` — 8 services: slug, title, icon, summary, deliverables, process steps, FAQ, image slot.
- `projects.ts` — 6 projects: title, sector, location, year, summary, image slot.
- `testimonials.ts`, `faqs.ts`, `jobs.ts`.

All strings in Portuguese (Angola). Placeholder contacts live in `site.ts` only.

## 9. Image workflow

1. Build ships with a branded `MediaFrame` placeholder (diamond motif + slot label + expected filename).
2. `docs/image-prompts.md` contains exact prompts per slot (hero, 8 services, 6 projects, about), each mapped to the target filename (`public/images/<slot>.jpg`).
3. User generates images externally and delivers them; dropping them in `public/images/` and setting the `src` in data files activates them.

## 10. Technical architecture

- Nuxt 4 app directory structure (`app/`), SSR disabled for deploy via `nuxt generate`.
- Tailwind v4 via `@tailwindcss/vite` + `@import "tailwindcss"` and `@theme` tokens in `app/assets/css/main.css`.
- `lucide-vue-next` icons, `motion-v` animations, `lenis` scroll.
- SEO: per-page title/description, Open Graph, JSON-LD `LocalBusiness` (name, address Huambo, services), sitemap.
- Static assets in `public/`.

## 11. Testing & acceptance

- `nuxt generate` builds without errors.
- Browser test (in-app browser): every route renders, no console errors, nav/menus/accordion/filter/form interactions work, responsive at mobile/tablet/desktop, keyboard navigation and focus states verified.
- Lighthouse-style performance sanity: images lazy-loaded, fonts controlled, animations transform/opacity only.

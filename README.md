# TERAKI · Website Corporativo

Site institucional da **TERAKI – Comércio, Serviços e Arquitetura, Lda** (Huambo, Angola).

Stack: **Nuxt 4** (SSG) · **Tailwind CSS v4** · **Lucide Icons** · **Motion for Vue** · **Lenis** · TypeScript.

## Começar

```bash
npm install
npm run dev        # http://localhost:3000
npm run generate   # build estático em .output/public
npm run preview    # pré-visualizar o build
npm run typecheck  # verificação de tipos
```

## Funcionalidades

- **Modo claro/escuro** com toggle no header, preferência guardada e respeito pelo tema do sistema (`prefers-color-scheme`).
- **Hero imersivo com Three.js**: losango dourado em wireframe + partículas com parallax do rato (pausa fora do ecrã, respeita `prefers-reduced-motion`).
- **Páginas dedicadas** para cada um dos 8 serviços e para cada projeto do portefólio.
- **Portefólio filtrável** por sector.
- Formulário de contacto com validação acessível, FAQ em accordion, mapa de Huambo.
- Navegação suave (Lenis), animações Motion for Vue, ícones Lucide.

## Estrutura

```
app/
  assets/css/main.css      Tokens de marca (Tailwind v4 @theme) e estilos base
  components/              Componentes de UI (header, footer, MediaFrame, …)
  data/                    Todo o conteúdo editável (serviços, contactos, projetos…)
  pages/                   Rotas (Home, Quem Somos, Serviços, Portefólio, …)
  layouts/default.vue      Estrutura global
docs/
  image-prompts.md         Prompts prontos para gerar as imagens
  superpowers/             Spec e plano de implementação
public/images/             Fotos finais (a fornecer pelo cliente)
```

## Editar conteúdo

- **Contactos, morada, redes sociais:** `app/data/site.ts` (valores marcados `PLACEHOLDER`).
- **Serviços:** `app/data/services.ts` (8 serviços, um por página em `/servicos/<slug>`).
- **Portefólio:** `app/data/projects.ts` (projetos ilustrativos até existirem casos reais).
- **Testemunhos / FAQ / Vagas:** `app/data/testimonials.ts`, `faqs.ts`, `jobs.ts`.

## Imagens

As imagens finais estão em `public/images/`, em WebP. O `MediaFrame` mostra um placeholder de marca quando `src` não está definido.
Para ativar uma foto real:

1. Gere ou recolha a imagem com o nome do slot (ex.: `hero-home.webp`) via `docs/image-prompts.md`.
2. Coloque o ficheiro em `public/images/`.
3. Defina `src: '/images/hero-home.webp'`:
   - **slots de dados** (`service-*`, `project-1…6`): campo `image.src` em `app/data/services.ts` ou `app/data/projects.ts`;
   - **slots fixos de página** (`about-team`, `careers`, `project-detalhe-1/2`): adicionar `src="/images/<slot>.webp"` ao `<MediaFrame>` na página (`quem-somos.vue`, `carreiras.vue`, `portefolio/[id].vue`).

Slots usados: `hero-home` ✅, `about-team` ✅, `service-<slug>` (×8, **falta `service-fiscalizacao`** — placeholder ativo), `project-1…6` ✅, `project-detalhe-1/2` ✅, `careers` ✅. Extras disponíveis em `public/images/`: `careers-alt.webp`, `cta-banner.webp`. O `MediaFrame` prefixa o `baseURL` do deploy automaticamente; imagens acima da dobra devem levar a prop `priority`.

## Notas de conteúdo

- Textos institucionais baseiam-se no registo comercial da empresa fornecido.
- Projetos, testemunhos e alguns números são **ilustrativos** até o cliente fornecer material real.
- O formulário de contacto valida no cliente; ligar ao serviço de envio (ex.: endpoint próprio ou Formspree) na publicação.

## Deploy

O resultado de `npm run generate` (`.output/public`) é estático: pode ser servido em qualquer hosting (Coolify, Vercel, Netlify, Nginx…).

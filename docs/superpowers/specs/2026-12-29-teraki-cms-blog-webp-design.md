# TERAKI CMS — Testemunhos, Sócios, Blog e WebP

Data: 2026-12-29
Estado: aprovado pelo cliente ("do it")

## Objetivo

Expandir o CMS Strapi e o site Nuxt com imagens em testemunhos e sócios, um blog gerido no CMS e conversão automática de imagens para WebP com redução de dimensões e peso.

## Modelo de conteúdo

- `testimonial`: adicionar `image` (media, imagem única, opcional). Campos existentes mantêm-se.
- `partner` (novo collection type “Sócio”, Draft & Publish):
  `name` (obrigatório), `role`, `area`, `image` (media opcional), `order`.
- `post` (novo collection type “Artigo do blog”, Draft & Publish):
  `title` (obrigatório), `slug` (uid gerado do título), `excerpt`, `cover` (media opcional), `content` (blocks rich text), `author`, `category`, `publishedAt` (Draft & Publish).
- Permissões públicas: `find`/`findOne` para `partner` e `post`, além dos tipos existentes.
- Seed idempotente: dois sócios atuais em `partners`; um artigo inicial de boas-vindas em `posts`.

## Frontend

- `app/data/site.ts`: manter `leadership` como fallback; o Nuxt passa a usar sócios do CMS.
- `useCms`: adicionar `partners` e `posts`; mapear imagens de testemunhos e sócios; fallback estático.
- Quem Somos: cartões de sócios com imagem quando existir, senão iniciais; texto da gerência gerado a partir dos sócios.
- Testemunhos: fotografia circular quando existir, senão inicial.
- Blog:
  - link “Blog” no menu principal e rodapé;
  - `/blog`: listagem por data descendente com capa, título, resumo, categoria e data; estado vazio;
  - `/blog/[slug]`: artigo com capa, metadados e renderização de blocks (parágrafos, títulos, listas ordenadas/não ordenadas, citações, ligações), sem HTML inseguro;
  - componente `BlogContent` para renderizar blocks.
- Fallback estático para `posts`: lista vazia; o site continua a compilar sem CMS.

## Conversão WebP com redução de tamanho

- Implementar extensão do serviço `image-manipulation` do plugin `upload` para:
  - orientar pela EXIF (`rotate()`);
  - redimensionar para caber em `1920px` no maior lado, sem ampliar imagens pequenas;
  - converter para WebP com qualidade `80` (configurável por `WEBP_QUALITY`);
  - atualizar `ext`, `mime`, `name` e metadados de dimensões/tamanho para que o provider e os formats responsivos guardem `.webp`.
- Imagens já em WebP: recompressão/redução apenas se excederem o limite de dimensão ou na migração única.
- Migração única idempotente no bootstrap, marcada em `strapi.store`:
  - percorrer ficheiros de imagem não-SVG;
  - converter ficheiros e respetivos `formats` para WebP com as mesmas regras de redimensionamento/qualidade;
  - renomear/reescrever no disco local (`public/uploads`) e atualizar `ext`, `mime`, `url`, `formats`, `size`, `width`, `height` na base de dados;
  - registar resumo no log e não bloquear o arranque em caso de erro num ficheiro.
- `sharp` já existe no Strapi (`@strapi/upload`); não adicionar dependência.
- Teste com imagem JPEG/PNG grande: verificar extensão `.webp`, MIME `image/webp`, dimensão máxima 1920px e tamanho final menor.

## Erros e testes

- Typecheck Nuxt e Strapi.
- Build Nuxt com CMS local e sem CMS (fallback).
- Verificar rotas `/blog`, `/blog/[slug]`, Quem Somos e testemunhos.
- Confirmar upload convertido para WebP e redução de tamanho.
- Publicar commits e atualizar imagem GHCR/Coolify quando aprovado.

## Fora de âmbito

- Comentários, newsletter, pesquisa full-text, tags como relação, i18n, CDN de imagens.
- Alteração de textos institucionais fixos (missão, valores, navegação além do link Blog).

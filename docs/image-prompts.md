# TERAKI — Prompts de Imagem

Prompts prontos a colar noutro modelo de geração de imagem. Todos em inglês (os modelos entendem melhor), com estilo consistente de marca: fotografia editorial documental, luz natural, tons dourado `#C6A046` e carvão `#151515`, contexto de Huambo, Angola.

**Estado:** 18 de 19 slots preenchidos em `public/images/` — falta `service-fiscalizacao.webp` (o placeholder mantém-se nesse serviço). Extras no zip: `careers-alt.webp`, `cta-banner.webp`.

**Regras comuns**
- **Rácio e resolução:** gerar no rácio indicado, 2K ou superior. Guardar como WebP (qualidade 82–85) em `public/images/<slot>.webp`.
- **Sem texto, letras, logótipos ou marcas de água** (o site aplica a identidade por cima).
- **Portefólio:** as imagens são 4:3 nos cartões e cortadas a 21:9 no topo da página de detalhe — manter o assunto centrado.
- **Hero:** a imagem é `object-cover`; o assunto tem de sobreviver a um recorte central vertical (mobile).
- **Prompt negativo comum** — usar em todos os slots (no Midjourney via `--no ...`; no Flux/SDXL no campo negativo; no Gemini/Imagen como lista de exclusão):

> CGI, 3D render, digital painting, illustration, concept art, HDR, tone-mapped, oversaturated, teal and orange, plastic or waxy textures, airbrushed skin, uncanny faces, extra fingers, perfect symmetry, floating objects, warped straight lines, fisheye, tilted horizon, motion blur, low resolution, JPEG artifacts, oversharpening, glow, halos, text, letters, numbers, signage, logo, watermark, signature, border, frame, stock photo poses, cartoon, anime, video game screenshot

- **Como ativar:** colocar o ficheiro em `public/images/` e definir `src: '/images/<slot>.webp'`.
  - Slots de dados (`service-*`, `project-1…6`): campo `image.src` em `app/data/services.ts` ou `app/data/projects.ts`.
  - Slots fixos de página (`about-team`, `careers`, `project-detalhe-1/2`): adicionar `src="/images/<slot>.webp"` ao `<MediaFrame>` na página correspondente.
  - O `MediaFrame` prefixa o `baseURL` do deploy automaticamente.

---

## Hero

### `hero-home.webp` · rácio 16:9 · 2560×1440 ou superior

✅ **Entregue:** `public/images/hero-home.webp` (1664×936, WebP), ligado no hero com `priority` (`eager` + `fetchpriority="high"`).

**Prompt principal (colar tal e qual):**

> A documentary architectural photograph of a contemporary concrete building under construction in Huambo, Angola, in the last hour of afternoon light. The structure is a clean three-storey concrete frame with board-marked columns and open floor plates, standing right of centre. One bay of steel scaffolding wraps its near corner, and a grey tarpaulin is tied off on the second floor. A tower crane stands far behind on the right edge, its jib cropped by the frame and softly out of focus. The working site in front is tidy but real: stacked grey blocks, coiled rebar with light surface rust, timber formwork leaning against a stack, a wheelbarrow, red laterite dust on the ground. Low rooftops and a few eucalyptus trees fade into atmospheric haze behind. No people in the foreground.
>
> Wide establishing shot from a slightly low three-quarter angle, 24mm lens, camera level, horizon straight. The building mass sits on the right third; the left third is deliberately open, a smooth gradient of sky for headline text. Perspective lines from the scaffolding and the building edge lead into the structure. The top of the building and the crane are cropped naturally by the frame, the way an editorial photographer would crop them.
>
> Late golden-hour sun rakes in from the left at a low angle: warm amber on the concrete faces turned toward it, long soft-edged shadows stretching right, cool blue-grey in the shaded side. A thin haze of dust hangs in the air. The sky is a clean dry-season gradient, pale warm at the horizon, slightly deeper blue above, with at most a few thin high wisps.
>
> Palette: warm sand, bone concrete, charcoal shadows, muted terracotta earth, restrained gold-amber sunlight. Natural contrast, deep but detailed shadows, highlights not clipped, no orange-and-teal grading, no oversaturation.
>
> Photographic realism: unretouched RAW file from a full-frame camera, 24mm at f/8, ISO 100, 1/250s. Natural vignetting, very subtle chromatic aberration at the frame edges, fine organic grain visible at 100%, true material texture — pores and formwork marks in the concrete, rust blooms on the rebar, cement dust on the scaffolding couplers, scuffed timber. The framing is slightly imperfect: the building is not mathematically centred, the block stack sits a little off-grid. It must read as a photograph taken on assignment by an architectural photographer — not a render, not a digital painting, not stock CGI.
>
> No text, no lettering, no signage, no logos, no watermark, no people in the foreground. Aspect ratio 16:9.

**Negative prompt:**

> CGI, 3D render, Unreal Engine, architectural visualisation, digital painting, illustration, concept art, HDR, tone-mapped, oversaturated, teal and orange, plastic textures, waxy surfaces, perfect symmetry, sterile empty site, floating objects, impossible scaffolding, melted rebar, bent crane, duplicated windows, warped straight lines, fisheye, tilted horizon, motion blur, low resolution, JPEG artifacts, oversharpening, glow, halos, text, letters, numbers, signage, logo, watermark, signature, border, frame, people in foreground, crowd, cartoon, anime, video game screenshot

**Versão curta (modelos com limite de prompt):**

> Editorial photograph of a concrete building under construction in Huambo, Angola, at golden hour. Three-storey frame, one bay of scaffolding, stacked blocks, coiled rebar, red laterite dust. Tower crane cropped at the right edge, softly out of focus. Wide 24mm shot, low three-quarter angle, building on the right third, clean gradient sky on the left for text. Low warm sun from the left, long shadows, cool blue-grey shade, thin dust haze. Unretouched RAW look, natural vignetting, fine grain, real material texture, no people in the foreground, no text, no watermark. 16:9.

**Parâmetros:** 16:9; seed fixa enquanto se ajusta a composição; `--style raw` no Midjourney (ou equivalente); guidance 2.5–3.5 e 30–40 passos em Flux/SDXL. O hero usa `object-cover`, por isso o edifício tem de continuar legível num recorte central vertical (mobile).

**Rejeitar se:** houver texto/letras; andaimes ou grua estruturalmente impossíveis; sombras em direções diferentes; aspeto de render (superfícies plásticas, céu HDR, cores saturadas); geometria deformada (janelas desalinhadas, linhas que deviam ser retas); o terço esquerdo tiver detalhe forte; houver pessoas em primeiro plano; ou a imagem estiver demasiado “limpa”, sem grão.

---

## Quem Somos

### `about-team.webp` · rácio 4:3

> An unretouched editorial photograph of two Angolan civil engineers — a woman in her thirties and a man in his forties, both in white hard hats and muted gold high-visibility vests over everyday work clothes — leaning over large architectural drawings on a sturdy table in a site office in Huambo. She traces a line with a pencil while he points at a structural detail; both are caught mid-conversation, concentrated on the drawing and unaware of the camera. Behind them a dusty window brings warm late-afternoon light; a rolled drawing, a scale model and two coffee cups sit on a shelf. 35mm lens at f/2.8, shallow depth of field, genuine expressions, natural skin texture, warm charcoal and gold palette. No text, no logos, no watermark. Aspect ratio 4:3.

---

## Serviços

### `service-fiscalizacao.webp` · rácio 16:10

> An unretouched editorial photograph of an Angolan site inspector in a white hard hat and dark work jacket standing beside a freshly poured concrete column, holding a clipboard and tape measure, checking the formwork alignment mid-action. His expression is focused and his posture natural. Around him, the controlled construction site shows timber formwork, steel props, a wheelbarrow and red laterite dust. Warm afternoon sun from the side, long soft shadows, fine dust in the air. 35mm lens at f/4, medium shot, sharp on the hands and concrete, shallow background. Natural grain, true material texture, muted charcoal and gold tones. No text, no logos, no watermark. Aspect ratio 16:10.

### `service-construcao.webp` · rácio 16:10

> An unretouched editorial photograph of three construction workers in reflective vests and dusty work boots levelling wet concrete on a slab at a building site in Huambo: one guides a vibrating screed while two work the concrete with a shovel and rake, faces turned down toward their work. A clean concrete frame rises behind them with open bays and scaffolding on one corner. Late golden-hour sunlight rakes in from the left, long shadows stretch across the slab, red soil and dust surround the work. Wide shot from a slightly low angle, 24mm at f/5.6, workers at mid-distance, natural grain and material texture. No text, no logos, no watermark. Aspect ratio 16:10.

### `service-estudos.webp` · rácio 16:10

> An unretouched editorial photograph of an architect's working desk in a studio in Huambo, seen from a three-quarter overhead angle: large hand-drafted floor plans held down by a small block, a white foam scale model of a modern house with a pergola, a laptop at an angle showing a plan sketch too small to read, a scale ruler, pencils and a chipped mug. Late-afternoon window light falls diagonally across the paper, the model casting a soft shadow. 50mm at f/4, shallow depth of field on the model, warm wood and charcoal tones, natural grain and paper texture. No legible text, no logos, no watermark. Aspect ratio 16:10.

### `service-formacao.webp` · rácio 16:10

> An unretouched editorial documentary photograph of a vocational construction class in a bright workshop in Huambo: a female instructor in a grey polo shirt and white hard hat demonstrates how to level a small block wall, while five young African trainees in work clothes and safety vests watch closely — one holding a spirit level, another taking notes. The workshop is practical: unfinished blockwork, wooden trestles, tools on a bench. Large windows on the left give soft diffused daylight. 35mm at f/2.8, candid framing, genuine attention and natural postures, real skin and fabric texture. No text, no logos, no watermark. Aspect ratio 16:10.

### `service-alimentacao.webp` · rácio 16:10

> An unretouched editorial photograph inside a clean school canteen in Huambo: a kitchen assistant in a white coat, hairnet and apron serves rice, beans and chicken into stainless steel trays, while a colleague passes a full tray along the counter. In the soft background, children in school uniforms eat at long tables, out of focus and turned away or in profile. Daylight comes from wide windows and mixes with the clean sheen of stainless steel. 35mm at f/2.8, focus on hands and trays, warm neutral palette, authentic rather than staged, natural grain. No text, no logos, no watermark. Aspect ratio 16:10.

### `service-restauracao.webp` · rácio 16:10

> An unretouched editorial photograph of a chef's hands finishing a plate of grilled fish with a golden sauce, fresh herbs and local vegetables on a handmade ceramic plate, on a dark wooden table in a restaurant in Huambo. A second plated dish and a glass of white wine sit nearby, a wisp of steam rises, and a warm pendant lamp mixes with soft window daylight. 50mm at f/2.8, shallow depth of field, focus on the plate and hands, blurred dining room in the background, natural colour and grain, real ceramic and wood texture. No text, no logos, no watermark. Aspect ratio 16:10.

### `service-manutencao.webp` · rácio 16:10

> An unretouched editorial photograph of a building maintenance technician in a clean navy work uniform and gloves on the facade of a modern office building in Huambo, checking the seal around a window with a tablet in one hand and a small moisture meter in the other. The facade combines concrete panels and dark metal frames; a ladder and tool trolley stand to the side. Warm morning light from the right, crisp shadows, a light breeze. Medium shot from slightly below, 35mm at f/5.6, sharp on the technician and facade, natural fabric texture, muted charcoal and gold tones. No text, no logos, no watermark. Aspect ratio 16:10.

### `service-acabamentos.webp` · rácio 16:10

> An unretouched editorial interior photograph of a finished contemporary living space in Huambo: warm oak panelling on one wall, charcoal stone flooring, brass and gold-tone pendant lamps, a curved linen sofa with a folded throw and a book, and a large window with sheer curtains letting in late-afternoon golden light. A single vase with local flowers sits on the coffee table. 24mm wide shot from the corner, straight verticals, warm highlights and soft shadows, visible wood grain and stone texture, lived-in and magazine-quality. Natural grain, no HDR, no text, no logos, no watermark. Aspect ratio 16:10.

---

## Portefólio

> Imagens 4:3 com o assunto centrado: nos cartões aparecem em 4:3 e no topo da página de detalhe são cortadas a 21:9.

### `project-1.webp` · rácio 4:3 — Centro Escolar Municipal

> An unretouched editorial architectural photograph of a completed modern school building in Huambo: a low two-storey block of clean concrete and timber, generous covered walkways with a rhythm of slender columns, a shaded courtyard with benches, young trees and red-earth paths. Late-afternoon golden light rakes across the facade and casts long shadows from the trees; a single distant silhouette walks under the corridor. 35mm at f/8 from a three-quarter angle, straight verticals, subject centred in the frame, real material texture, natural grain. No text, no logos, no watermark. Aspect ratio 4:3.

### `project-2.webp` · rácio 4:3 — Residência Nova Esperança

> An unretouched editorial architectural photograph of a contemporary family house in Huambo at golden hour: warm white plastered volumes, charcoal window frames, a timber pergola over a terrace, a small courtyard with a tree, a low garden wall with tropical plants and red soil. Warm light glows through a large window. 28mm at f/8, three-quarter view, straight verticals, subject centred in the frame, warm highlights and cool soft shadows, real plaster, timber and leaf texture, natural grain. No text, no logos, no watermark. Aspect ratio 4:3.

### `project-3.webp` · rácio 4:3 — Reabilitação de Sede Administrativa

> An unretouched editorial interior photograph of a renovated corporate lobby in Huambo: a charcoal stone feature wall, a warm wood reception desk with brushed brass trim, linear gold pendant lights, a polished concrete floor reflecting the light and a large plant in a ceramic pot. A receptionist is softly out of focus behind the desk. Warm interior light mixes with daylight from the entrance glass. 24mm at f/5.6, straight verticals, subject centred in the frame, natural reflections, stone and wood texture, natural grain. No text, no logos, no watermark. Aspect ratio 4:3.

### `project-4.webp` · rácio 4:3 — Mercado de Bairro

> An unretouched editorial photograph of a steel market pavilion under construction in Huambo: a wide-span steel roof structure with exposed trusses, part of the corrugated metal roof laid, bright red laterite earth in front and workers in vests and hard hats finishing the concrete floor. Soft late-afternoon sun breaks through the trusses and casts parallel shadows. 24mm at f/8 from a low angle, strong structural rhythm, subject centred in the frame, real steel, concrete and dust texture, natural grain. No text, no logos, no watermark. Aspect ratio 4:3.

### `project-5.webp` · rácio 4:3 — Restaurante Sabores do Huambo

> An unretouched editorial interior photograph of a restaurant in Huambo in the evening: warm terracotta walls, a charcoal bar and wooden tables set with ceramic plates and small brass lamps, an open kitchen glowing softly at the back, gold pendant lights and a few empty chairs. Low warm light reflects on glass and wood, creating a cosy, refined atmosphere. 24mm at f/4, straight verticals, subject centred in the frame, rich material texture, natural grain, no readable signage. Aspect ratio 4:3.

### `project-6.webp` · rácio 4:3 — Cozinha Central de Refeições Escolares

> An unretouched editorial photograph of a school meals central kitchen in Huambo: a professional stainless steel kitchen where staff in white coats, aprons and hairnets portion rice, beans and chicken into large meal trays, with clean worktops and trolleys lined up. High windows let in diffused daylight that reflects off the steel. 35mm at f/4, focus on hands and trays, candid action, cool steel tones warmed by the food, subject centred in the frame, natural grain. No text, no logos, no watermark. Aspect ratio 4:3.

### `project-detalhe-1.webp` · rácio 4:3 — Detalhe da obra (páginas de detalhe)

> An unretouched editorial architectural detail photograph: a board-marked concrete column meeting a charcoal steel beam, with warm late-afternoon light raking across the junction, revealing formwork grain, rust marks and fine dust. 70mm at f/5.6, shallow depth of field, warm gold and charcoal palette, real concrete and steel texture, natural vignetting and grain. No text, no logos, no watermark. Aspect ratio 4:3.

### `project-detalhe-2.webp` · rácio 4:3 — Detalhe do acabamento (páginas de detalhe)

> An unretouched editorial detail photograph of premium interior finishes: a warm oak panel with visible grain meeting a brushed brass strip and a charcoal stone surface, soft window light from the left, a single leaf shadow falling across the wood, subtle reflections. 85mm at f/4, shallow depth of field, tactile materials, warm neutral palette, natural grain. No text, no logos, no watermark. Aspect ratio 4:3.

---

## Carreiras

### `careers.webp` · rácio 4:3

> An unretouched editorial documentary photograph of a site briefing in Huambo: a young Angolan woman engineer in a white hard hat and reflective vest talks through a plan on a clipboard with two colleagues — a man and a woman in work clothes and hard hats — all three relaxed and genuinely smiling, one gesturing toward the building behind them. Warm late-afternoon light, soft shadows, a concrete frame and scaffolding softly out of focus in the background. 35mm at f/2.8, candid moment, natural skin and fabric texture, dust in the air. No text, no logos, no watermark. Aspect ratio 4:3.

---

## Opcional

### `cta-banner.webp` · rácio 21:9

> An unretouched editorial architectural detail photograph of a contemporary building facade in Huambo: dark concrete fins alternating with warm timber and glass, low golden-hour sun raking from the left, long graphic shadows, a strip of sky and a eucalyptus tip. 70mm at f/8, abstract and elegant, negative space on the left, no people, real material texture, natural grain. No text, no logos, no watermark. Aspect ratio 21:9.

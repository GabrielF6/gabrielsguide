# Gabriel's Guide (nome provisório)

Blog de filmes e séries (finais explicados, onde assistir, listas) em **Next.js 16 (App Router) + TypeScript**, com posts em **MDX**.

## Comandos

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # testes unitários (Vitest)
npm run typecheck
npm run build
```

Copie `.env.example` para `.env.local` e preencha `NEXT_PUBLIC_SITE_URL` e `NEXT_PUBLIC_AMAZON_TAG`.

## Trocar o nome do site

Tudo fica em [`src/config/site.ts`](src/config/site.ts): nome, descrição, categorias, tag da Amazon e regras de anúncio. Header, footer, títulos, Open Graph e JSON-LD leem dali.

## Escrever um post

Crie `content/posts/<slug>.mdx` (o nome do arquivo é a URL `/posts/<slug>`):

```mdx
---
title: "Filme X: final explicado"
description: "Resumo de 150 a 160 caracteres para o Google."
date: 2026-12-03
updated: 2026-12-10        # opcional
category: final-explicado  # final-explicado | onde-assistir | listas
tags: ["terror", "a24"]
cover: /images/filme-x.jpg # opcional, em public/
work:                      # opcional, vira Movie/TVSeries no JSON-LD
  title: "Filme X"
  type: filme              # filme | serie
  year: 2025
draft: true                # opcional, só aparece em dev
---

Texto...
```

Componentes disponíveis no MDX:

| Componente | Uso |
| --- | --- |
| `<AmazonProduct asin="B0..." title="..." />` | Card de produto com link de afiliado (`rel="sponsored"`) |
| `<WhereToWatch title="..." options={[{ service: "Netflix", kind: "assinatura" }]} checkedAt="2026-12-03" />` | Caixa "onde assistir" |
| `<Spoiler title="...">...</Spoiler>` | Bloco recolhido de spoiler |
| `<AdSlot id="..." />` | Anúncio manual (os automáticos já entram sozinhos) |

**Anúncios:** um `<AdSlot>` com rótulo "Publicidade" e altura reservada é inserido automaticamente a cada `ads.everyParagraphs` parágrafos (máximo `ads.maxPerPost`), via o plugin [`src/lib/remark-ad-slots.ts`](src/lib/remark-ad-slots.ts). Para plugar AdSense ou outra rede, edite [`src/components/AdSlot.tsx`](src/components/AdSlot.tsx).

## SEO

- `generateMetadata` em posts e categorias (title, description, canonical, Open Graph, Twitter)
- `src/app/sitemap.ts` e `src/app/robots.ts`
- JSON-LD: `WebSite` na home, `BlogPosting` + `BreadcrumbList` nos posts ([`src/lib/seo.ts`](src/lib/seo.ts))

## Deploy (Firebase Hosting, plano Spark)

O site é exportado como HTML estático (`output: "export"`) para a pasta `out/` e servido pelo Firebase Hosting no site `gabrielsguide` (https://gabrielsguide.web.app). Os valores de produção ficam em [`.env.production`](.env.production).

```bash
npx firebase login      # só na primeira vez
npm run deploy          # build + firebase deploy --only hosting
```

Para testar localmente como no Firebase: `npm run build && npx firebase emulators:start --only hosting`.

Limitações do export estático: sem API routes, ISR, middleware nem otimização de imagens do Next. Tudo é gerado no build, então um post novo só aparece depois de um novo deploy.

## Estrutura

```
content/posts/        posts .mdx
src/app/              rotas (home, /posts/[slug], /categoria/[slug], sitemap, robots)
src/components/       Header, Footer, PostCard, AdSlot, AmazonProduct, WhereToWatch, Spoiler, JsonLd, MdxContent
src/config/site.ts    configuração central (nome do site etc.)
src/lib/              posts, SEO, URLs, afiliado, plugin de anúncios
tests/                testes unitários
```

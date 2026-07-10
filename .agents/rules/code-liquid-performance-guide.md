---
trigger: always_on
---

# code-liquid-performance-guide.md
> Regras obrigatórias de performance, responsividade e acessibilidade para código Liquid/Shopify.
> Aplica-se a: sections, snippets, templates, layout, assets (CSS/JS) do tema.
> Este arquivo é gate de qualidade — nenhuma seção/PR é considerada pronta sem passar por este checklist.

---

## 1. Imagens

- `loading="lazy"` obrigatório em **toda** imagem, EXCETO:
  - Hero/banner principal (`loading="eager" fetchpriority="high"`)
  - Logo no header
  - Primeira imagem de produto acima do fold no PDP
- `width` e `height` (ou `aspect-ratio` via CSS) obrigatórios em toda `<img>` — previne CLS.
- Usar sempre `srcset` + `sizes` para imagens de produto/coleção/banner responsivos. Nunca servir uma única resolução fixa para todos os breakpoints.
- Nunca usar a master image sem redimensionar via `image_url`. Definir o `width` mais próximo do necessário no maior breakpoint (ex.: não pedir 2000px para um card de 400px).
- **[Adicional]** Para a LCP image (geralmente o hero), além de `fetchpriority="high"`, adicionar `<link rel="preload" as="image" href="...">` no `<head>` quando a imagem for renderizada via CSS `background-image` (nesse caso lazy loading nativo não funciona).
- **[Adicional]** O Shopify já negocia automaticamente formato AVIF/WebP via `image_url` — não forçar `.jpg`/`.png` explícito na URL.
- **[Adicional]** Imagens puramente decorativas: `alt=""` + `role="presentation"` (já cobre acessibilidade e evita leitura desnecessária por screen reader, o que também reduz overhead).

## 2. CSS

- Critical CSS (header, hero, layout principal) inline no `<head>` do `layout/theme.liquid`.
- CSS não crítico carregado de forma assíncrona (`media="print" onload="this.media='all'"` ou `rel="preload" as="style"`).
- Nunca usar `@import` em CSS — bloqueia renderização em cascata.
- Evitar CSS não utilizado: se uma section tem CSS próprio, isolar em asset por section (`{{ 'section-xyz.css' | asset_url }}`) e carregar só quando a section existir na página, não globalmente.
- **[Adicional]** Reservar espaço (via `min-height`, `aspect-ratio`, skeleton) para qualquer conteúdo carregado de forma assíncrona ou por apps (banners de app, reviews, upsell) — essa é a causa mais comum de CLS em temas Shopify reais, mais do que imagens.

## 3. JavaScript

- `defer` em scripts que manipulam DOM; `async` em scripts independentes (analytics, pixels).
- Nunca script síncrono no `<head>` sem `defer`/`async`.
- **[Adicional]** Scripts de apps de terceiros (reviews, upsell, chat) devem, sempre que a integração permitir, ser carregados sob demanda (on interaction / on visibility via `IntersectionObserver`) em vez de no load inicial — são a principal causa de JS pesado em temas Shopify com muitos apps instalados.
- **[Adicional]** Evitar tasks longas no main thread (>50ms). Quebrar processamento pesado em chunks (`requestIdleCallback` ou `setTimeout` de 0) para não travar interações do usuário.

## 4. Liquid — loops e lookups

- Nunca repetir lookup de objeto (`collections['x']`, `all_products['y']`) dentro de um loop — fazer `assign` antes.
- Sempre limitar loops de produtos/coleções com `limit:` quando não houver paginação.
- Usar `{% liquid %}` para blocos de lógica com múltiplas linhas — mais legível, sem impacto direto em performance, mas reduz erro humano.
- **[Adicional]** Evitar acesso a metafields dentro de loop de forma repetida sem cache — se o mesmo metafield é usado em múltiplos itens, buscar uma vez fora do loop quando possível.
- **[Adicional]** Preferir `{% assign %}` a `{% capture %}` quando não há necessidade de montar string — `capture` tem overhead maior.

## 5. render vs include

- `{% include %}` é proibido (depreciado, escopo compartilhado, sem cache).
- Sempre `{% render 'snippet', param: valor %}` — escopo isolado, permite cache do Shopify.
- Passar apenas os campos necessários pro snippet, não o objeto inteiro, quando o snippet só usa 1-2 propriedades.

## 6. Responsividade

- Mobile-first obrigatório: estilos base = mobile, `@media (min-width: ...)` para tablet (768px) → desktop (1024px) → desktop grande (1440px).
- Tipografia fluida com `clamp()` em headings e textos de destaque.
- Testar layout real em 320px, 768px, 1024px e 1440px antes de considerar a section pronta — não confiar só no resize do DevTools em uma única direção.

## 7. Acessibilidade (impacta SEO e Lighthouse diretamente)

- `alt` descritivo em toda imagem de conteúdo; `alt=""` em decorativas.
- HTML semântico: `<header>`, `<nav aria-label="...">`, `<main>`, `<footer>` — nunca `<div class="header">`.
- Nunca `outline: none` sem substituto. Usar `:focus-visible` com outline visível (mín. 2px, contraste adequado).
- Contraste mínimo: 4.5:1 (texto normal), 3:1 (texto grande ≥18px ou ≥14px bold).
- Todo `<input>` precisa de `<label for="...">` associado — nunca depender só de `placeholder`.
- **[Adicional]** Botões só com ícone precisam de `aria-label` descritivo.
- **[Adicional]** Elementos interativos custom (dropdowns, modais, accordions em Liquid+JS) precisam de `aria-expanded`, `role` e navegação por teclado (`Tab`/`Enter`/`Esc`) funcionando — Lighthouse Accessibility penaliza isso mesmo com HTML visualmente correto.
- **[Adicional]** Nunca usar `<div>`/`<span>` genéricos quando existe elemento semântico equivalente:
  - Listas de produtos/coleções → `<ul>`/`<li>`, nunca `<div>` empilhada.
  - Título de section/card → `<h2>`/`<h3>` respeitando hierarquia da página (nunca pular de `h1` pra `h4`).
  - Botão que dispara ação JS → `<button type="button">`, nunca `<div onclick="...">` ou `<a href="#">`.
  - Conteúdo agrupado (ex.: card de produto) → `<article>` quando fizer sentido semântico (item autocontido, reutilizável).
- **[Adicional]** Ao revisar PR, se aparecer `<div>` fazendo papel de botão, link, lista ou heading, é bloqueio — não é "nice to have".

## 8. Métricas — Core Web Vitals (ATUALIZADO)



| Métrica | O que mede | Meta ("Good") |
|---|---|---|
| LCP (Largest Contentful Paint) | Tempo até o maior elemento visível carregar | < 2.5s |
| **INP (Interaction to Next Paint)** | Tempo entre interação do usuário e próxima atualização visual na tela | **≤ 200ms** |
| CLS (Cumulative Layout Shift) | Deslocamentos visuais durante carregamento | < 0.1 |
| TTFB (Time to First Byte) | Tempo até o servidor responder | < 800ms |

- Causas mais comuns de INP ruim em temas Shopify: JS de apps de terceiros competindo pela main thread, event handlers pesados, DOM muito grande com seletores custosos.
- Medir sempre no modo **Mobile** do Lighthouse (mais exigente que Desktop) e, se possível, sob throttling de rede (Slow 4G) — a loja de dev geralmente tem poucos produtos e não reflete o volume real de dados em produção.

## 9. Checklist de gate antes de abrir PR

Nenhum PR de tema deve ser aberto sem:

1. `shopify theme check` rodado, sem `Error`, warnings críticos justificados no PR.
2. Lighthouse mobile rodado ANTES e DEPOIS da mudança — scores registrados no PR (não só "melhorou", mas números).
3. Confirmação visual em 320px, 768px, 1024px e 1440px.
4. Nenhuma imagem sem `width`/`height` ou `aspect-ratio`.
5. Nenhum `{% include %}` no diff.
6. Nenhum script síncrono novo sem `defer`/`async`.
7. Se a mudança tocar em mais de uma section/snippet simultaneamente (ex.: refactor de imagem responsiva em várias sections ao mesmo tempo), validar CADA arquivo isoladamente antes do commit — mudanças simultâneas em múltiplos arquivos Liquid são a causa mais comum de regressão silenciosa de Lighthouse difícil de bisseccionar depois.

## 10. Notas de ferramentas

- `shopify theme check --auto-correct` só corrige o que é mecânico (ex.: formatação) — sempre revisar o diff gerado, nunca aceitar cegamente.
- Regras de lint mais relevantes para performance: `ImgWidthAndHeight`, `DeprecatedTag` (pega `include`), `UnusedAssign`.
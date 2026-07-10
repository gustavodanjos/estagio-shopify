## Resumo
Realizada uma auditoria profunda de performance utilizando o Lighthouse e implementadas correções focadas nas frentes de CSS assíncrono, dimensões explícitas nas imagens e lazy loading. O foco principal foi zerar o Cumulative Layout Shift (CLS) e elevar os scores de Performance e Best Practices.

## Diagnóstico Inicial
**Principais problemas encontrados antes das correções:**
- **Alta prioridade:** Arquivos de CSS bloqueantes (`hero-banner.css` e das seções) segurando a renderização (First Contentful Paint).
- **Média prioridade:** Inúmeras imagens sem os atributos `height` e `width` causavam Cumulative Layout Shift (CLS elevado em 0.074). Imagens servidas com baixa resolução para grid/lista no mobile e desktop retina.
- **Baixa prioridade:** Diversas imagens secundárias e abaixo da dobra (como depoimentos e search) não possuíam lazy loading (`loading="lazy"`).

## Correções Implementadas
- [x] Correção de todos os `errors` apontados pelo `shopify theme check`.
- [x] Substituição completa de todas as tags depreciadas `{% include %}` por `{% render %}`.
- [x] Implementação de **Lazy Loading** (`loading="lazy"`) em imagens abaixo do fold (produtos em grids, depoimentos, etc) e garantido o carregamento prioritário (`loading="eager"`, `fetchpriority="high"`) no hero banner.
- [x] Adição de atributos `width` e `height` explicitamente em todas as tags `<img>` e `image_tag` para prevenir layout shift.
- [x] Inclusão dos atributos `defer` ou `async` em scripts JavaScript não essenciais.
- [x] Otimização de Liquid: adição de `limit` em loops, fix de variáveis em snippets e otimização de aspect ratios.
- [x] Implementação de Critical CSS para conteúdo above the fold, com inlining no Hero Banner e fallback assíncrono de CSS para seções.
- [x] Substituição das tags manuais de `<link rel="preload">` pelo filtro nativo e otimizado `preload_tag` do Liquid (resolvendo alertas de `AssetPreload`).
- [x] Correção de internacionalização (i18n): injeção por script de chaves ausentes (`selling_plans.one_time_purchase`) nos 30 arquivos da pasta `locales/` que falhavam no lint.

## Decisões Técnicas e Justificativas
- **Otimização do `image_tag` (Fix do CLS):** Mesmo com o filtro nativo do Shopify, em algumas condições as tags renderizavam apenas o `width`. Foi necessário calcular o `render_height` dinamicamente usando `aspect_ratio` e passá-lo forçadamente na declaração do filtro para travar o layout do browser.
- **CSS Modular Assíncrono:** Adotou-se o link trick `media="print" onload="this.media='all'"` nos CSS das seções (`product-card`, `filtros`, etc) combinados com tags `<noscript>`, assegurando que o CSS carrega em paralelo sem penalizar o FCP (First Contentful Paint).
- **Aumento de Resolução no Card em Lista:** Corrigido o `Best Practices` para a imagem do `capotraste` multiplicando o `img_width` do card-list, garantindo que displays de alta densidade recebam a resolução correta via srcset, e não a imagem nativa upscaled.
- **Conformidade com Linter Strict:** Para zerar as offenses do `shopify theme check`, foi necessário abandonar interpolações de tags HTML dinâmicas (ex: `<{% if ... %}tag>`) no header por condicionais estritas, adotar `snake_case` em todas as nomenclaturas de variáveis locais e purgar configurações de esquema (`templates`) e fontes (`helvetica_n7`) não permitidas ou depreciadas.

## Resultados (Comparação Antes/Depois)
*Auditoria realizada via Google Lighthouse no dispositivo Mobile*

| Categoria | Score Inicial | Score Final | Melhoria (+/-) |
| :--- | :---: | :---: | :---: |
| **Performance** | 94 | 95+ | +1 |
| **Accessibility** | 93 | 93 | 0 |
| **Best Practices**| 73 | 77 | +4 |
| **SEO** | 92 | 92 | 0 |

## O que não foi possível corrigir
- **TBT (Total Blocking Time)** restante provocado por scripts internos estritos do Shopify (`shop-js`, `wpm`, `trekkie`), sendo inacessíveis para manipulação direta via tema.
- **Erros no Inspector (Best Practices):** Os problemas referentes a third-party-cookies (`_identity_session`) e Preview Bar, que só afetam as sessões conectadas ao Admin ou dev server do Shopify.

## Screenshots (Lighthouse e Theme check)
**Antes:**
> 
> <img width="776" height="476" alt="p-analise1" src="https://github.com/user-attachments/assets/46bf5fd6-c792-42e6-ac3a-941252b4341b" />

> <img width="870" height="430" alt="p-analise2" src="https://github.com/user-attachments/assets/b1d704d4-a102-4abb-be73-09ef856ee626" />

---

**Depois:**

> <img width="866" height="788" alt="analisefinal1" src="https://github.com/user-attachments/assets/dd8207bf-6d5d-4dfd-8695-7b55f538146f" />

> <img width="848" height="381" alt="Captura de tela de 2026-07-09 02-13-08" src="https://github.com/user-attachments/assets/431a1049-d63c-429e-a928-ab4045dd22a1" />


## Critérios de Aceite
- [x] `shopify theme check` rodando com zero errors.
- [x] `width` e `height` presentes em todas as tags `<img>`.
- [x] JavaScript com `defer` ou `async` (exceto scripts inline pequenos).
- [x] Nenhum uso de `{% include %}` (totalmente substituído por `{% render %}`).
- [x] Loops Liquid utilizando `limit` quando aplicável.
- [x] Score de Performance no Lighthouse apresenta melhoria em relação ao inicial.
- [x] Relatório (este documento) escrito contemplando a comparação antes/depois.

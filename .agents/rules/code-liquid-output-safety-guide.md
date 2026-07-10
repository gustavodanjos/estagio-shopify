---
trigger: always_on
---

# code-liquid-output-safety-guide.md
> Regras obrigatórias sobre escape, sanitização e output de conteúdo dinâmico/merchant em Liquid.
> Aplica-se a: sections, snippets, templates que renderizam settings, blocks, metafields ou dados de terceiros.
> Este arquivo é gate de qualidade — nenhuma seção/PR é considerada pronta sem passar por este checklist.

---

## 1. Campos de texto simples (`text`, `textarea`)

- **Sempre** aplicar `| escape` em campos `type: "text"` ou `"textarea"` do schema antes de renderizar, mesmo que pareçam "seguros" (ex.: título, label de botão, alt text).
- Nunca confiar que o merchant não vai colar HTML/script num campo de texto simples — o Shopify não sanitiza esses tipos automaticamente, só faz output cru.
- Exceção: valores que já passam por outro filtro que também escapa (ex.: `| default: ... | escape` é redundante só se o default já é uma string literal seguramente).

## 2. Campos `richtext`

- Campos `type: "richtext"` **já vêm sanitizados pelo Shopify** (o editor limita a um conjunto de tags permitidas: `p`, `strong`, `em`, `ul/li`, `a`, `h1-h6`, etc.) — **nunca aplicar `| escape` neles**, isso quebraria a formatação (renderizaria as tags como texto literal).
- Mesmo sanitizado, **nunca confiar cegamente em `href` de links inseridos via richtext** — se o snippet processa/extrai esses links programaticamente (ex.: regex pra pegar `<a href>`), validar o protocolo (bloquear `javascript:`) antes de reusar.
- Não usar richtext para campos que precisam de estrutura garantida (ex.: se o design exige sempre um único parágrafo, usar `textarea` + `escape`, não `richtext` — richtext dá liberdade estrutural demais pro merchant.

## 3. Metafields

- Metafields do tipo `rich_text` (definição do Shopify) passam pelo mesmo tratamento de sanitização que `richtext` de schema — não escapar.
- Metafields do tipo `single_line_text_field` / `multi_line_text_field` **não são sanitizados** — sempre `| escape`.
- Metafields do tipo `json` renderizados diretamente (ex.: via app custom) — tratar como não confiável, nunca usar `{{ metafield.value }}` cru se o valor pode conter HTML; extrair campos específicos e escapar cada um.
- **[Crítico]** Nunca usar `| strip_html` como substituto de `| escape` esperando segurança — `strip_html` remove tags mas não previne todos os vetores (ex.: atributos com `javascript:` sobrevivem em alguns edge cases de parsing malformado). Use `escape` para texto puro, sanitização nativa do Shopify para rich text.

## 4. Links e URLs (`url`, `button_link`, etc.)

- Campos `type: "url"` do schema: o Shopify já restringe a valores internos (produtos, coleções, páginas) ou URLs externas via input — **ainda assim, nunca interpolar o valor dentro de `href` sem `| escape`** se houver concatenação manual com outras strings (ex.: `href="{{ base }}{{ block.settings.link }}"`).
- Se o link for usado em `target="_blank"`, sempre acompanhar de `rel="noopener noreferrer"` — previne `window.opener` reverse tabnabbing (isso é XSS-adjacent, não é bug de Liquid, mas é gate obrigatório em qualquer `<a target="_blank">`).

## 5. JSON inline (schema settings → JS)

- Nunca interpolar settings do Liquid direto dentro de `<script>` sem passar por `| json`:
  - ❌ `const title = "{{ section.settings.title }}";` (quebra com aspas/quotes no valor, permite injeção de JS)
  - ✅ `const title = {{ section.settings.title | json }};`
- Isso vale pra **qualquer** valor Liquid injetado em JS inline, mesmo números e booleans — `| json` normaliza o tipo e escapa corretamente.

## 6. App blocks / conteúdo de terceiros

- Sections com `{% content_for 'blocks' %}` (app blocks) não têm controle sobre o HTML renderizado pelo app — não é possível sanitizar, mas:
  - Isolar o app block em um wrapper próprio (`<div class="app-block-wrapper">`) pra conter CSS/layout quebrado sem vazar pro resto da section.
  - Nunca dar `overflow: visible` sem limite em containers que hospedam app blocks — apps mal-comportados podem quebrar layout da página toda.

## 7. Checklist de gate antes de abrir PR

1. Todo campo `text`/`textarea` renderizado tem `| escape`.
2. Nenhum campo `richtext`/metafield `rich_text` tem `| escape` aplicado (quebraria formatação).
3. Nenhuma interpolação Liquid direta dentro de `<script>` sem `| json`.
4. Todo `<a target="_blank">` tem `rel="noopener noreferrer"`.
5. Nenhum metafield tipo texto simples ou JSON renderizado cru sem tratamento.
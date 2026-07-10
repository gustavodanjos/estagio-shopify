# Tema Customizado Dawn - Loja de Violões

## Descrição do Projeto

Este projeto é o desafio final da Sprint 2. Ele consistiu na customização do tema padrão Dawn, transformando-o em um tema moderno e sob medida para uma **Loja de Violões**.

O foco do projeto foi entregar seções visualmente exclusivas para o nicho musical, além de garantir 100% de adequação às regras rigorosas de performance e segurança do ecossistema Shopify (Liquid Performance Guide e Output Safety Guide). O código garante acessibilidade, mobile-first (nativamente, sem bibliotecas pesadas de JS), imagens lazy-loaded controladas e proteção contra XSS no output de Liquid.

## Lista das Sections Customizadas Criadas

As seguintes seções foram construídas do zero (não existem no Dawn padrão):

1. **Countdown Banner** (`countdown-banner.liquid`)
2. **Guia de Formatos de Violão** (`guitar-shape-guide.liquid`)

---

## Descrição de Cada Section

### 1. Countdown Banner (Banner de Contagem Regressiva)

Uma seção altamente conversiva, voltada para promoções de tempo limitado (como Black Friday, queimas de estoque, etc).

- **Funcionalidade:** O lojista define uma data e horário alvo. Um script rápido em Vanilla JS atualiza os dias, horas, minutos e segundos.
- **Blocks Dinâmicos:** A seção foi arquitetada com blocos totalmente flexíveis. É possível adicionar, remover e reordenar o Título (`heading`), Texto descritivo (`text`), Timer (`timer`), e Botão de CTA (`button`).
- **Arquitetura:** CSS (`countdown-banner.css`) e JS (`countdown-banner.js`) próprios isolados, que são injetados somente se a seção for utilizada.

### 2. Guia de Formatos de Violão (Guitar Shape Guide)

Uma seção interativa e educacional criada para ajudar o cliente a entender visualmente a diferença entre tamanhos de violão (Folk, Clássico, Jumbo) antes da compra, evitando a hesitação comum em compras online de instrumentos.

- **Funcionalidade:** Exibe imagens (silhuetas) acompanhadas de títulos e dicas sobre o timbre/uso ideal de cada violão.
- **Responsividade Avançada:** Em dispositivos mobile, transforma-se nativamente em um carrossel horizontal contínuo. Usa CSS `scroll-snap-type` puro (zero JavaScript para a rolagem), preservando nota máxima de Interaction to Next Paint (INP).
- **Acessibilidade & Segurança:** HTML construído em listas semânticas (`<ul role="list">`), garantindo rastreabilidade por leitores de tela.

---

## Lista de Metafields Configurados

Para apresentar especificações técnicas diretamente na tela do Produto sem depender da descrição em rich text, foram criados os seguintes Metafields (exibidos automaticamente através do snippet `guitar-specs.liquid` injetado na `main-product.liquid`):

- **Formato do Corpo:** `custom.formato_do_corpo` (Ex: Folk)
- **Sistema de Captação:** `custom.sistema_de_captacao` (Ex: Acústico)
- **Tipo de Corda:** `custom.tipo_de_corda` (Ex: Aço)

> **Nota Técnica:** Como os metafields do tipo string não são sanitizados por padrão, eles são renderizados estritamente com o filtro `| escape`.

---

## Instruções para Rodar Localmente

1. Certifique-se de ter o [Shopify CLI](https://shopify.dev/docs/apps/tools/cli) atualizado instalado na sua máquina.
2. Clone o repositório e navegue até a pasta raiz do tema via terminal:
   ```bash
   cd exercicios/semana-4/desafio4.2/dawn
   ```
3. Autentique-se e inicie o servidor na sua loja de desenvolvimento:
   ```bash
   shopify theme dev --store=nome-da-sua-loja.myshopify.com
   ```
4. O Shopify CLI irá gerar um link de preview local (geralmente `http://127.0.0.1:9292`). Abra-o no navegador para testar as seções e o snippet de metafield.

---

## Evidências


### Seção 1: Countdown Banner

> <img width="1851" height="702" alt="banner-promoção-countdown" src="https://github.com/user-attachments/assets/57cbcf5a-e8bd-46fb-92a7-8b11f06852d5" />

### Seção 2: Guia de Formatos de Violão

> <img width="1851" height="702" alt="gui-de-formato" src="https://github.com/user-attachments/assets/4c09c1f2-c544-421e-bbd0-9d0b67a27717" />

### Metafields do Produto (Tabela)

> <img width="1851" height="956" alt="snippet-violao" src="https://github.com/user-attachments/assets/d1cf5a5f-295e-4956-9232-2466a28a863e" />

### Relatório Lighthouse

> <img width="1851" height="956" alt="lighthous-report" src="https://github.com/user-attachments/assets/3ce3f00f-ce88-45d9-889b-2bcec42445cf" />
<div align="center">

# 🛍️ Estágio Shopify — Estágio AI/R

**Repositório de exercícios, desafios e atividades práticas do programa de estágio da AI/R**

[![Shopify](https://img.shields.io/badge/Shopify-Liquid-96BF48?logo=shopify&logoColor=white)](https://shopify.dev/)
[![Liquid](https://img.shields.io/badge/Liquid-Template%20Engine-67B7D1?logo=shopify&logoColor=white)](https://shopify.github.io/liquid/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)
[![HTML5](https://img.shields.io/badge/HTML5-Semântico-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-Mobile--First-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/CSS)
[![Git](https://img.shields.io/badge/Git-Fluxo%20Profissional-F05032?logo=git&logoColor=white)](https://git-scm.com/)
[![GitHub](https://img.shields.io/badge/GitHub-PRs%20%26%20Reviews-181717?logo=github&logoColor=white)](https://github.com/)
[![Dawn](https://img.shields.io/badge/Dawn-Tema%20Base-5C6AC4?logo=shopify&logoColor=white)](https://github.com/Shopify/dawn)
[![Shopify CLI](https://img.shields.io/badge/Shopify%20CLI-Theme%20Dev-00C7B7?logo=shopify&logoColor=white)](https://shopify.dev/docs/api/shopify-cli)
[![Lighthouse](https://img.shields.io/badge/Lighthouse-Performance-FF6F00?logo=lighthouse&logoColor=white)](https://developer.chrome.com/docs/lighthouse)

</div>

---

## 📋 Índice

- [Sobre o Repositório](#-sobre-o-repositório)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Semanas e Desafios](#-semanas-e-desafios)
- [Tema — A Casa do Violão](#-tema--a-casa-do-violão)
- [Diretório .agents](#-diretório-agents)
- [Como Rodar Localmente](#-como-rodar-localmente)
- [Padrões de Projeto](#-padrões-de-projeto)
- [Autor](#-autor)

---

## 📖 Sobre o Repositório

Repositório criado para armazenar os exercícios, desafios e atividades práticas desenvolvidas durante o programa de estágio da **AI/R**, com foco em desenvolvimento web, Git, GitHub, JavaScript, Shopify, Liquid e boas práticas de programação.

Ao longo do programa, foram trabalhadas competências como:

- **Fluxo profissional com Git e GitHub** — criação de branches, commits semânticos, Pull Requests e Code Review
- **Identificação e correção de bugs** — análise crítica de código com e sem auxílio de IA
- **Uso crítico de ferramentas de IA** — Copilot e assistentes como apoio, não como substituto
- **Desenvolvimento de temas Shopify** — customização do tema Ski (baseado no Dawn) para uma loja de violões
- **Criação de sections em Liquid** — uso de filtros, condicionais, loops e snippets reutilizáveis
- **Performance de tema** — auditoria com Lighthouse e `shopify theme check`, otimização de CLS, LCP e INP

---

## 📁 Estrutura do Projeto

```
estagio-shopify/
├── .agents/                          # Regras e specs para agentes de IA
│   ├── rules/
│   │   ├── code-liquid-output-safety-guide.md
│   │   └── code-liquid-performance-guide.md
│   └── specs/
│       ├── spec-countdown-timer.md
│       └── spec-guitar-shape-guide.md
│
├── exercicios/
│   ├── Ski-theme/                    # 🎸 Tema principal — A Casa do Violão
│   │   ├── assets/
│   │   ├── config/
│   │   ├── layout/
│   │   ├── locales/
│   │   ├── sections/
│   │   ├── snippets/
│   │   └── templates/
│   │
│   ├── semana-1/                     # Git, JavaScript e reflexão sobre IA
│   │   ├── sobre-mim.md
│   │   ├── calculadora.js
│   │   ├── caca-bugs.md
│   │   ├── caca-bugs-corrigido.js
│   │   ├── sem-ia.js
│   │   ├── com-ia.js
│   │   ├── reflexao-ia.md
│   │   └── quando-usar-ia.md
│   │
│   ├── semana-2/                     # Fundamentos de Liquid
│   │   ├── desafio2.1/               # Variáveis, objetos e outputs
│   │   ├── desafio2.2/               # Filtros de Liquid
│   │   └── desafio2.3/               # Loops, condicionais e snippets
│   │
│   ├── semana-3/                     # Sections customizadas
│   │   ├── desafio3.1/               # Hero Banner com blocos dinâmicos
│   │   └── desafio3.2/               # Metafields: Brand Info + Product Extra Info
│   │
│   └── semana-4/                     # Performance e tema final
│       ├── desafio4.1/               # Auditoria de performance (Lighthouse)
│       └── desafio4.2/               # Sections extras e backup (Dawn)
│
└── README.md
```

---

## 📅 Semanas e Desafios

| Semana | Tema                     | Desafios                                                             |
| :----: | ------------------------ | -------------------------------------------------------------------- |
| **1**  | Git, JavaScript e IA     | Fluxo Git, caça-bugs, código com/sem IA, reflexão sobre uso de IA    |
| **2**  | Fundamentos de Liquid    | Variáveis e outputs, filtros, loops/condicionais/snippets            |
| **3**  | Sections Customizadas    | Hero Banner dinâmico, metafields (Brand Info + Product Extra Info)   |
| **4**  | Performance e Tema Final | Auditoria Lighthouse, tema customizado completo para loja de violões |

---

##  Tema — A Casa do Violão

O tema principal do repositório é o **Ski-theme** (`exercicios/Ski-theme/`), um tema Shopify customizado para a loja fictícia **A Casa do Violão**. Ele integra todas as sections, snippets, metafields e melhorias de performance desenvolvidas ao longo das semanas do programa.

### Desktop

#### Página inicial

> <video src="https://github.com/user-attachments/assets/55d52f05-51ab-44e9-a81a-51087d0fffc5" controls></video>

#### Página de produtos

> <video src="https://github.com/user-attachments/assets/51429322-f9fa-471b-80b3-1eb8c81169fa" controls></video>

#### Página de Exercícios (página que contém os exercícios do estágio)

> <video src="https://github.com/user-attachments/assets/497c2ec7-5c79-4010-a75e-e1f0c45b2aa2" controls></video>

#### Lighthouse — Relatório de Performance

> <img width="1866" height="1025" alt="Captura de tela de 2026-07-10 07-54-23" src="https://github.com/user-attachments/assets/fdc2b1cb-9f0d-4561-85f3-60ac8b7ff77a" />

---

## 🤖 Diretório `.agents`

O diretório `.agents/` contém documentação técnica utilizada como contexto e regras para agentes de IA (como Copilot, Gemini, etc.) durante o desenvolvimento:

### `rules/` — Guias de Qualidade

Regras obrigatórias que funcionam como **gate de qualidade** para todo código Liquid produzido:

| Arquivo                              | Finalidade                                                                                         |
| ------------------------------------ | -------------------------------------------------------------------------------------------------- |
| `code-liquid-output-safety-guide.md` | Regras de escape, sanitização e output seguro de conteúdo dinâmico em Liquid (prevenção de XSS)    |
| `code-liquid-performance-guide.md`   | Regras de performance, responsividade e acessibilidade (imagens, CSS, JS, Liquid, Core Web Vitals) |

### `specs/` — Especificações de Sections

Documentos de especificação seguindo o formato **Problem → Solution → User Stories → Implementation Decisions**:

| Arquivo                      | Section                                      |
| ---------------------------- | -------------------------------------------- |
| `spec-countdown-timer.md`    | Especificação completa do Countdown Banner   |
| `spec-guitar-shape-guide.md` | Especificação completa do Guitar Shape Guide |

> Esses arquivos garantem que qualquer agente de IA trabalhando no projeto tenha o contexto completo das decisões de arquitetura, regras de segurança e padrões de performance do ecossistema Shopify.

---

## 🚀 Como Rodar Localmente

### Pré-requisitos

- [Node.js](https://nodejs.org/) (v18+)
- [Shopify CLI](https://shopify.dev/docs/api/shopify-cli) instalado e atualizado
- Acesso a uma [loja de desenvolvimento Shopify](https://partners.shopify.com/)

### Passos

1. **Clone o repositório:**

   ```bash
   git clone https://github.com/gustavodanjos/estagio-shopify.git
   cd estagio-shopify
   ```

2. **Navegue até o tema principal (Ski-theme):**

   ```bash
   cd exercicios/Ski-theme
   ```

3. **Autentique-se e inicie o servidor de desenvolvimento:**

   ```bash
   shopify theme dev --store=nome-da-sua-loja.myshopify.com
   ```

4. **Acesse o preview** no link gerado pelo CLI (geralmente `http://127.0.0.1:9292`).

---

## 📏 Padrões de Projeto

### Git & Branches

- **Branch principal:** `main` (protegida)
- **Branch de desenvolvimento:** `development`
- **Branches de feature:** `exercicio/<semana>-<descricao>` (ex: `exercicio/4.2-tema-customizado-completo`)
- Todo código entra via **Pull Request** com revisão obrigatória

### Commits Semânticos

Seguimos a convenção [Conventional Commits](https://www.conventionalcommits.org/):

| Prefixo     | Uso                                |
| ----------- | ---------------------------------- |
| `feat:`     | Nova funcionalidade                |
| `fix:`      | Correção de bug                    |
| `docs:`     | Alteração em documentação          |
| `style:`    | Formatação (sem mudança de lógica) |
| `refactor:` | Refatoração de código              |
| `chore:`    | Tarefas de manutenção              |

### Clean Code

- **Liquid:** Uso de `{% render %}` (nunca `{% include %}`), variáveis em `snake_case`, `assign` preferido sobre `capture`
- **CSS:** Mobile-first com `@media (min-width: ...)`, tipografia fluida com `clamp()`, CSS modular por section
- **JS:** `defer` em scripts de DOM, `async` em analytics, sem scripts síncronos no `<head>`
- **Imagens:** `loading="lazy"` obrigatório (exceto hero), `width`/`height` explícitos, `srcset` + `sizes` para responsividade
- **Segurança:** `| escape` em campos `text`/`textarea`, `| json` para interpolação em `<script>`, `rel="noopener noreferrer"` em links `target="_blank"`
- **Acessibilidade:** HTML semântico (`<header>`, `<nav>`, `<main>`, `<footer>`), `alt` descritivo em imagens, contraste mínimo 4.5:1

### Qualidade

- `shopify theme check` executado com zero errors antes de cada PR
- Lighthouse Mobile auditado antes e depois de alterações de performance
- Testes visuais em 320px, 768px, 1024px e 1440px

---

## 👤 Autor

<div align="center">

**Gustavo Fernandes dos Anjos**

[![GitHub](https://img.shields.io/badge/GitHub-gustavodanjos-181717?logo=github&logoColor=white)](https://github.com/gustavodanjos)

📍 Alegrete/RS

_Desenvolvido durante o programa de estágio da AI/R_

</div>

<p align="center">
  <img src="extension/public/logo.png" alt="logo tatami-a11y" width="120" />
</p>

## Leia este README no seu idioma

| Idioma                                        | README                             |
| :-------------------------------------------- | :--------------------------------- |
| 🇺🇸 English                                    | [README.md](README.md)             |
| 🌐 العربية (Arabic)                           | [README_ar.md](README_ar.md)       |
| 🇧🇷 Português do Brasil (Brazilian Portuguese) | [README_br-pt.md](README_br-pt.md) |
| 🇨🇳 简体中文 (Simplified Chinese)              | [README_cn.md](README_cn.md)       |
| 🇩🇪 Deutsch (German)                           | [README_de.md](README_de.md)       |
| 🇪🇸 Español (Spanish)                          | [README_es.md](README_es.md)       |
| 🇫🇷 Français (French)                          | [README_fr.md](README_fr.md)       |
| 🇯🇵 日本語 (Japanese)                          | [README_jp.md](README_jp.md)       |
| 🇰🇷 한국어 (Korean)                            | [README_kr.md](README_kr.md)       |

### 🙏🏽 Créditos de tradução

Um agradecimento especial a [Mark Mind](https://www.markmind.dev/) por tornar estas traduções possíveis.

# Extensão Chrome tatami-a11y

Uma extensão Chrome que fornece auditoria de acessibilidade para componentes `tatami-a11y`. Ela escaneia a aba ativa por componentes tatami-a11y, executa verificações de acessibilidade automatizadas com Axe e exibe os resultados com snippets de correção acionáveis.

A extensão oferece duas interfaces: um **painel do DevTools** (principal, para fluxos de trabalho de desenvolvimento ativos) e um **popup** (secundário, para varreduras rápidas avulsas). Para o guia completo, consulte [USAGE.md](USAGE.md).

## O que ela faz

Quando você abre o painel do DevTools ou clica no ícone da extensão em uma página que usa componentes tatami-a11y, a extensão:

- Descobre componentes tatami-a11y pelo atributo `data-tatami-component`
- Executa verificações de acessibilidade Axe contra cada componente usando regras WCAG 2.1 AA/AAA e melhores práticas
- Audita a própria interface da extensão contra WCAG 2.2 AA (consulte [WCAG-2.2-AA-AUDIT-REPORT.md](WCAG-2.2-AA-AUDIT-REPORT.md))
- Exibe violações com níveis de impacto (crítico, sério, moderado, menor) e orientação WCAG
- Gera snippets de código copiáveis para corrigir problemas comuns de acessibilidade
- Captura avisos de console específicos do tatami em um painel dedicado
- Fornece links rápidos para documentação, Storybook e sites de demonstração

## Estado atual

**[USAGE.md](USAGE.md)** — Guia do desenvolvedor para usar a extensão

**Funcionalidades totalmente implementadas:**

- Painel de auditoria do DevTools com interface JetBrains Mono Nerd Font
- Interface popup de acesso rápido para varreduras rápidas de página única
- Scanner de página com integração Axe-core (WCAG 2.1 AA/AAA + melhores práticas)
- UI do painel de auditoria com sanitização escapeHtml, gerenciamento de foco e suporte a movimento reduzido
- Gerador de snippets com modelos de correção para 10+ tipos de violações comuns
- Interceptor de avisos de console para avisos específicos do tatami (buffer de 100 itens)
- Painel de links rápidos com links para documentação, Storybook, demos, GitHub e npm
- Auditoria WCAG 2.2 AA da própria interface da extensão (popup + painel de auditoria) — verificada limpa

**Cobertura de testes:**

- 145 testes unitários/integração (todos passando)
- 14 testes E2E usando Playwright (todos passando)
- Compilação TypeScript: limpa (sem erros)
- Sistema de build: Vite + TypeScript, saída para `dist/`
- CI: todos os jobs verdes em `main` (lint, typecheck, testes unitários, E2E, verificação de dependências, validação do manifesto)

**Modelo de permissões:**

- Usa apenas permissões `activeTab` + `scripting`
- Injeção sob demanda via acionamento do popup/painel (sem scripts de conteúdo sempre ativos)
- Sem permissões de host (o usuário deve abrir explicitamente o popup ou o painel para escanear)

**Limitações conhecidas:**

- Não testado em navegadores Chromium não-Chrome (Edge, Brave, etc.)
- Limite de avisos codificado em 50 no popup, 100 no interceptor
- Nenhum limite de cobertura imposto em CI

## Política de privacidade

Esta extensão processa todos os dados localmente no seu navegador. Nenhum dado é transmitido para servidores externos. Consulte [PRIVACY.md](PRIVACY.md) para obter detalhes.

## Instalação

Este repositório usa `pnpm`.

```bash
pnpm install
```

Se você ainda não tem pnpm instalado, instale-o globalmente primeiro:

```bash
npm install -g pnpm
```

## Build

O processo de build compila TypeScript e agrupa os pontos de entrada da extensão.

```bash
pnpm build
```

Isso gera os arquivos da extensão em `dist/`. O `popup.html` construído é emitido em `dist/extension/popup.html` para corresponder à configuração do manifesto.

## Visualização

Como esta é uma extensão Chrome, a visualização no navegador é feita carregando a extensão descompactada de `dist/`.

1. Execute o build:
   ```bash
   pnpm build
   ```
2. Abra o Chrome e vá para `chrome://extensions`.
3. Ative o modo de desenvolvedor.
4. Clique em `Load unpacked` e selecione a pasta `dist/`.

## Testes

Execute a suíte de testes unitários e integração:

```bash
pnpm test
```

Execute testes E2E com Playwright:

```bash
pnpm e2e
```

Verificação de tipos sem build:

```bash
pnpm typecheck
```

Lint do codebase:

```bash
pnpm lint
```

## Arquivos chave do projeto

- `package.json` — scripts npm e declarações de dependências
- `tsconfig.json` — configurações de compilação TypeScript
- `vite.config.ts` — configuração de bundling e saída
- `extension/manifest.json` — manifesto de extensão Chrome (Manifest V3)
- `extension/background.ts` — manipulador de mensagens do service worker e lógica de injeção
- `extension/popup.ts` — UI do popup e comportamento de runtime
- `extension/panel.ts` — UI do painel de auditoria do DevTools e comportamento de runtime
- `extension/devtools.html` — página de registro do painel do DevTools
- `extension/scanner.ts` — scanner de página e integração Axe
- `extension/audit-panel.ts` — lógica da UI do painel de auditoria injetável
- `extension/snippet-generator.ts` — geração de snippets de correção
- `extension/warning-interceptor.ts` — captura de avisos de console
- `extension/quick-links.ts` — funcionalidade e estilos de links rápidos

## Estrutura de diretórios

```text
.
├── .gitignore
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── tsconfig.json
├── vite.config.ts
├── vitest.config.ts
├── extension/
│   ├── manifest.json
│   ├── background.ts
│   ├── devtools.html
│   ├── devtools.ts
│   ├── popup.html
│   ├── popup.ts
│   ├── panel.html
│   ├── panel.ts
│   ├── scanner.ts
│   ├── audit-panel.ts
│   ├── audit-panel.css
│   ├── snippet-generator.ts
│   ├── warning-interceptor.ts
│   ├── quick-links.ts
│   ├── public/
│   │   ├── logo.png
│   │   ├── favicon.ico
│   │   ├── fonts/ (JetBrains Mono Nerd Font)
│   │   └── icons/ (16, 32, 48, 128 px)
│   ├── test/
│   │   ├── setup.ts
│   │   ├── *.test.ts (testes unitários/integração)
│   │   └── e2e/ (testes Playwright)
│   └── dist/ (saída de build, ignorada pelo git)
├── README.md (e 8 traduções)
├── USAGE.md (e 8 traduções)
├── PRIVACY.md
├── CONTRIBUTING.md
└── WCAG-2.2-AA-AUDIT-REPORT.md
```

## Contribuição

Consulte [CONTRIBUTING.md](CONTRIBUTING.md) para configuração de desenvolvimento, diretrizes de código e instruções de teste.

## Considerações de segurança

- Todas as strings derivadas da página do usuário (seletores, valores de atributos, conteúdo de texto) são sanitizadas via `escapeHtml` antes da renderização em popup.ts, audit-panel.ts e quick-links.ts
- Falhas do Axe-core são capturadas e retornam arrays vazios em vez de lançar
- O modelo de permissões é mínimo: apenas `activeTab` + `scripting`
- Nenhum dado é enviado para servidores externos; todo processamento é local
- A Política de Segurança de Conteúdo é definida em `manifest.json` para as páginas da extensão

## Notas para mantenedores

- `dist/` é deliberadamente ignorado pelo git e nunca deve ser commitado.
- A extensão usa Manifest V3 com um script de service worker em segundo plano.
- Os testes E2E rodam headless com o Chromium do Playwright e são estáveis em CI.
- A extensão é testada especificamente contra o Chrome; outros navegadores Chromium não são testados.

## Problemas conhecidos

- Limites codificados (50 avisos no popup, 100 no interceptor) deveriam ser configuráveis
- Nenhum limite de cobertura imposto em CI
- Nenhum processo de versionamento/changelog definido
- Tratamento de desinstalação/atualização não considerado
- Compatibilidade entre navegadores (Edge, Brave, etc.) não testada

## Lista de verificação de prontidão para produção

**Bloqueadores (devem ser corrigidos antes do envio para a loja):**

- Testar em navegadores Chromium não-Chrome (Edge, Brave, etc.)
- Definir processo de versionamento/changelog
- Adicionar tratamento de desinstalação/atualização

**Bom ter (melhoram a qualidade, mas não bloqueiam):**

- Tornar os limites de avisos configuráveis
- Adicionar a imposição de limite de cobertura em CI
- Melhorar o UX do popup para resultados de auditoria de acessibilidade
- Adicionar cobertura E2E mais abrangente

---

Esta extensão é mantida ativamente. Contribuições são bem-vindas, especialmente para os bloqueadores de prontidão para produção listados acima.

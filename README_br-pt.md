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

Uma extensão Chrome que fornece auditoria de acessibilidade para componentes `tatami-a11y`. Ela escaneia a aba ativa por componentes tatami-a11y, executa verificações de acessibilidade automatizadas com Axe, e exibe os resultados com snippets de código corrigíveis em uma interface popup.

## O que ela faz

Esta extensão envolve a biblioteca de componentes `tatami-a11y` como uma extensão de navegador. Quando você clica no ícone da extensão em uma página que usa componentes tatami-a11y, ela:

- Descobre componentes tatami-a11y pelo atributo `data-tatami-component`
- Executa verificações de acessibilidade Axe contra cada componente usando regras WCAG 2.1 AA/AAA e melhores práticas
- Exibe violações com níveis de impacto (crítico, sério, moderado, menor) e orientação WCAG
- Gera snippets de código copiáveis para corrigir problemas comuns de acessibilidade
- Captura avisos de console específicos do tatami em um painel dedicado
- Fornece links rápidos para documentação, Storybook e sites de demonstração

**[USAGE_br-pt.md](USAGE_br-pt.md)** — Guia do desenvolvedor para usar a extensão

## Estado atual

**Funcionalidades totalmente implementadas:**

- Scanner de página com integração Axe-core (WCAG 2.1 AA/AAA + melhores práticas)
- Painel de auditoria UI com escapeHtml sanitização, gerenciamento de foco e suporte a movimento reduzido
- Gerador de snippets com modelos de correção para 10+ tipos de violações comuns
- Interceptor de avisos de console para avisos específicos do tatami (buffer de 100 itens)
- Painel de links rápidos com links para documentação, Storybook, demos, GitHub e npm

**Cobertura de testes:**

- 145 testes unitários/integração (143 passando, 2 falhando no tratamento de avisos popup)
- 14 testes E2E usando Playwright (12 passando, 2 instáveis devido à detecção de ID de extensão)
- Compilação TypeScript: limpa (sem erros)
- Sistema de build: Vite + TypeScript, saída para `dist/`

**Modelo de permissões:**

- Usa apenas permissões `activeTab` + `scripting`
- Injeção sob demanda via gatilho popup (sem scripts de conteúdo sempre ativos)
- Sem permissões de host (usuário deve abrir explicitamente o popup para escanear)

**Limitações conhecidas:**

- Testes E2E têm falhas intermitentes na detecção de ID de extensão
- Nenhuma Política de Segurança de Conteúdo definida no manifesto
- Nenhum documento de política de privacidade (exigido para Chrome Web Store)
- Não testado em navegadores Chromium não-Chrome (Edge, Brave, etc.)
- Limite de avisos codificado em 50 no popup, 100 no interceptor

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
- `extension/background.ts` — manipulador de mensagens service worker e lógica de injeção
- `extension/popup.ts` — UI popup e comportamento de runtime
- `extension/scanner.ts` — scanner de página e integração Axe
- `extension/audit-panel.ts` — lógica UI do painel de auditoria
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
│   ├── popup.html
│   ├── popup.ts
│   ├── scanner.ts
│   ├── audit-panel.ts
│   ├── audit-panel.css
│   ├── snippet-generator.ts
│   ├── warning-interceptor.ts
│   ├── quick-links.ts
│   ├── test/
│   │   ├── setup.ts
│   │   ├── *.test.ts (testes unitários/integração)
│   │   └── e2e/ (testes Playwright)
│   └── public/
│       └── icons/ (16, 32, 48, 128 px)
├── README.md (e 8 traduções)
└── dist/ (saída de build, ignorada pelo git)
```

## Contribuir

### Corrigir bugs

1. Instale dependências com `pnpm install`.
2. Faça sua alteração de código em `extension/` ou configuração raiz.
3. Execute testes: `pnpm test` e `pnpm typecheck`.
4. Build para verificar: `pnpm build`.
5. Carregue a extensão descompactada de `dist/` para testes manuais.

### Adicionar funcionalidades

- Mantenha o escopo de permissões mínimo (prefira `activeTab` sobre permissões mais amplas).
- Use injeção de scripts sob demanda em vez de scripts de conteúdo sempre ativos.
- Se adicionar recursos web acessíveis, atualize `extension/manifest.json`.
- Adicione testes para nova funcionalidade (unitário/integração e E2E quando aplicável).
- Certifique-se de que todo conteúdo derivado do usuário seja sanitizado com `escapeHtml` antes da renderização.

### Estilo de código

- Siga o estilo TypeScript / ESM existente.
- Mantenha nomes de API exportados estáveis se usados por testes ou service worker.
- Use `escapeHtml` para qualquer conteúdo derivado da página do usuário que seja renderizado na UI da extensão.

## Considerações de segurança

- Todas as strings derivadas da página do usuário (seletores, valores de atributos, conteúdo de texto) são sanitizadas via `escapeHtml` antes da renderização em popup.ts, audit-panel.ts e quick-links.ts
- Falhas do Axe-core são capturadas e retornam arrays vazios em vez de lançar
- O modelo de permissões é mínimo: apenas `activeTab` + `scripting`
- Nenhum dado é enviado para servidores externos; todo processamento é local
- **Faltando:** Uma Política de Segurança de Conteúdo deve ser adicionada a manifest.json antes do envio para a loja

## Notas para mantenedores

- `dist/` é deliberadamente ignorado pelo git e nunca deve ser commitado.
- A extensão usa Manifest V3 com um script de service worker em segundo plano.
- Testes E2E usam Chromium do Playwright; eles podem ser instáveis devido ao tempo de detecção de ID de extensão.
- A extensão é testada especificamente contra Chrome; outros navegadores Chromium não são testados.

## Problemas conhecidos

- 2 testes unitários em popup.test.ts falham devido a casos extremos de tratamento de avisos (discrepâncias de comprimento de array esperado)
- 2 testes E2E falham intermitentemente devido a problemas de detecção de ID de extensão no Playwright
- Nenhum documento de política de privacidade (exigido para envio ao Chrome Web Store)
- Nenhuma Política de Segurança de Conteúdo definida em manifest.json
- Limites codificados (50 avisos no popup, 100 no interceptor) deveriam ser configuráveis
- Nenhum CONTRIBUTING.md ou modelos de issues/PR
- Nenhum limite de cobertura imposto em CI
- Nenhum processo de versionamento/changelog definido
- Tratamento de desinstalação/atualização não considerado
- Compatibilidade entre navegadores (Edge, Brave, etc.) não testada

## Lista de verificação de prontidão para produção

**Bloqueadores (deve corrigir antes do envio para a loja):**

- Adicionar documento de política de privacidade
- Adicionar Política de Segurança de Conteúdo a manifest.json
- Corrigir 2 testes unitários falhando em popup.test.ts (tratamento de avisos)
- Corrigir instabilidade de testes E2E (detecção de ID de extensão)
- Adicionar CONTRIBUTING.md ou seção de contribuição
- Adicionar modelos de issues/PR

**Bom ter (melhoram a qualidade mas não bloqueiam):**

- Tornar limites de avisos configuráveis
- Impor limite de cobertura em CI
- Definir processo de versionamento/changelog
- Testar em Edge/Brave/outros navegadores Chromium
- Considerar tratamento de desinstalação/atualização
- Adicionar script de lint a package.json (já existe mas não documentado)
- Melhorar UX popup para resultados de auditoria de acessibilidade
- Adicionar cobertura E2E mais abrangente

---

⚠️ **Nota de tradução:** Esta tradução foi atualizada estruturalmente para corresponder à nova versão em inglês, mas a precisão técnica das novas seções não foi verificada por falantes nativos. Uma revisão é recomendada antes de confiar totalmente nesta tradução para decisões técnicas.

Esta extensão é mantida ativamente. Contribuições são bem-vindas, especialmente para os bloqueadores de prontidão para produção listados acima.

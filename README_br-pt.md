<p align="center">
  <img src="extension/public/logo.png" alt="logo tatami-a11y" width="120" />
</p>

## Leia este README no seu idioma

| Idioma | README |
|:---------|:---------|
| 🇺🇸 English | [README.md](https://github.com/chejholloway/tatami-a11y/blob/main/README.md) |
| 🌐 العربية (Arabic) | [README_ar.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_ar.md) |
| 🇧🇷 Português do Brasil (Brazilian Portuguese) | [README_br-pt.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_br-pt.md) |
| 🇨🇳 简体中文 (Simplified Chinese) | [README_cn.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_cn.md) |
| 🇩🇪 Deutsch (German) | [README_de.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_de.md) |
| 🇪🇸 Español (Spanish) | [README_es.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_es.md) |
| 🇫🇷 Français (French) | [README_fr.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_fr.md) |
| 🇯🇵 日本語 (Japanese) | [README_jp.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_jp.md) |
| 🇰🇷 한국어 (Korean) | [README_kr.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_kr.md) |

### 🙏🏽 Créditos de tradução

A special thanks to [Mark Mind](https://www.markmind.dev/) for making these translations possible.

# Extensão Chrome tatami-a11y

Uma extensão leve para Chrome que fornece um painel de auditoria de acessibilidade para componentes `tatami-a11y`. Ela injeta um scanner na aba ativa, encontra componentes `tatami-a11y`, executa verificações Axe de acessibilidade e exibe resultados acionáveis em uma pequena interface popup.

## Para que serve este projeto

Este repositório é o invólucro compilável da extensão do navegador em torno da biblioteca de componentes `tatami-a11y`. Não é a biblioteca em si. Em vez disso, ele entrega uma extensão Chrome que:

- descobre componentes `tatami-a11y` na página atual
- executa verificações Axe automatizadas nesses componentes
- mostra violações, níveis de impacto e orientações WCAG
- gera pequenos snippets de correção inline para problemas comuns de acessibilidade
- captura avisos específicos do Tatami a partir de `console.warn`
- expõe um painel de links rápidos para docs, storybook e demos

O objetivo é ajudar desenvolvedores a auditar e melhorar a acessibilidade de componentes Tatami UI por meio de um fluxo de trabalho de extensão de navegador.

## Estado atual

- O projeto vive na raiz do repositório.
- Os arquivos fonte estão em `extension/`.
- A saída de build é escrita em `dist/`.
- `dist/` é intencionalmente ignorado no git e não deve ser rastreado.
- A extensão usa Manifest V3 e um script de serviço worker como background.
- `popup.html` é gerado na raiz de `dist/` para corresponder à configuração do manifesto.

## O que se espera alcançar

- Fornecer uma experiência de auditoria sem instalação para páginas de componentes Tatami.
- Manter o escopo de permissões mínimo usando `activeTab` e injeção de script sob demanda.
- Oferecer um fluxo de trabalho rápido para desenvolvedores escanearem o conteúdo da página sem scripts de conteúdo sempre ativos.
- Expor tanto questões de acessibilidade quanto avisos de runtime específicos do Tatami.
- Ajudar equipes a melhorar componentes com orientações de correção direcionadas e copiáveis.

## Instalação

Este repositório usa `pnpm`.

```bash
pnpm install
```

Se você ainda não instalou o pnpm, instale-o globalmente primeiro:

```bash
npm install -g pnpm
```

## Build

O processo de build compila TypeScript e empacota os pontos de entrada da extensão.

```bash
pnpm build
```

Isso coloca os arquivos da extensão em `dist/`. O `popup.html` compilado é emitido em `dist/popup.html`, para que o manifesto possa carregá-lo corretamente.

## Visualização

Como esta é uma extensão do Chrome, a visualização no navegador é feita carregando a extensão desempacotada de `dist/`.

1. Execute o build:
   ```bash
   pnpm build
   ```
2. Abra o Chrome e vá para `chrome://extensions`.
3. Ative o modo Desenvolvedor.
4. Clique em `Load unpacked` e selecione a pasta `dist/`.

## Testes

Os testes são implementados usando Vitest e os helpers de mock de extensão em `extension/test/`.

Execute a suíte de testes com:

```bash
pnpm vitest run --reporter=verbose
```

Se você quiser um modo watch durante o desenvolvimento, use:

```bash
pnpm vitest
```

## Arquivos chave do projeto

- `package.json` — scripts npm e declarações de dependências
- `tsconfig.json` — configurações de compilação TypeScript
- `vite.config.ts` — configurações de empacotamento e saída
- `extension/manifest.json` — manifesto da extensão Chrome
- `extension/background.ts` — manipulador de mensagens do service worker e lógica de injeção
- `extension/popup.ts` — lógica da UI popup e comportamento em runtime
- `extension/scanner.ts` — scanner de página e integração Axe
- `extension/audit-panel.ts` — lógica da UI do painel de auditoria
- `extension/warning-interceptor.ts` — captura de avisos do console
- `extension/quick-links.ts` — recurso de links rápidos e estilos

## Estrutura de diretório

```text
.
├── .gitignore
├── package.json
├── pnpm-lock.yaml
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
│   └── public/
│       └── icons/
├── README.md
├── README_ar.md
├── README_br-pt.md
├── README_cn.md
├── README_de.md
├── README_es.md
├── README_fr.md
├── README_jp.md
└── README_kr.md
```

## Contribuindo

### Consertando bugs

1. Instale dependências com `pnpm install`.
2. Faça sua alteração em `extension/` ou na configuração raiz.
3. Execute os testes relevantes:
   - `pnpm vitest run --reporter=verbose`
4. Faça o build para verificar o local da saída e o alinhamento do manifesto:
   - `pnpm build`
5. Se você alterar o manifesto ou entradas de build, confirme se `dist/popup.html` existe e é referenciado em `extension/manifest.json`.

### Adicionando recursos

- Mantenha o modelo de permissões do Chrome extension mínimo.
- Prefira injeção de script sob demanda em vez de scripts de conteúdo sempre ativos.
- Se adicionar novos recursos web-acessíveis, atualize `extension/manifest.json` e confirme que são compilados em `dist/`.
- Evite rastrear arquivos gerados no git; comprometa apenas o código-fonte e a configuração.

### Estilo de código

- Siga o estilo TypeScript / ESM existente na raiz e em `extension/`.
- Mantenha nomes de API exportados estáveis se eles forem usados por testes ou importações do service worker.
- Importe explicitamente módulos com efeitos colaterais quando exigido pelo gráfico do Vite.

## Notas para mantenedores

- `dist/` é deliberadamente ignorado e não deve ser comprometido.
- A extensão usa um repositório no nível raiz, não um repositório git aninhado dentro de `extension/`.
- Se você precisar regenerar a extensão para testes locais no Chrome, use `pnpm build` e carregue `dist/` como uma extensão desempacotada.
- O manifesto está configurado para Manifest V3 e usa `service_worker`.

## Ideias de melhoria

- Adicione scripts `pnpm test` ou `pnpm lint` para simplificar fluxos de trabalho comuns.
- Adicione um README dedicado ou documentação para o processo de build e carregamento da extensão.
- Adicione testes de ponta a ponta reais para a extensão do Chrome usando Playwright ou Puppeteer.
- Adicione relatórios de cobertura para Vitest e mantenha linhas de base de cobertura.
- Melhore a UX do popup para resultados de auditoria de acessibilidade e feedback de cópia de snippet.

---

Se quiser, também posso ajudar a escrever um `CONTRIBUTING.md` menor ou um modelo de issue/PR para este repositório.

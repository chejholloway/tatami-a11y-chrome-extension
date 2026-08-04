<p align="center">
  <img src="../../extension/public/logo.png" alt="logotipo tatami-a11y" width="120" />
</p>

## Leia este README no seu idioma

| Language                                      | README                               |
| :-------------------------------------------- | :----------------------------------- |
| 🇺🇸 English                                    | [README.md](../../../README.md)      |
| 🌐 العربية (Arabic)                           | [README_ar.md](./README_ar.md)       |
| 🇧🇷 Português do Brasil (Brazilian Portuguese) | [README_br-pt.md](./README_br-pt.md) |
| 🇨🇳 简体中文 (Simplified Chinese)              | [README_cn.md](./README_cn.md)       |
| 🇩🇪 Deutsch (German)                           | [README_de.md](./README_de.md)       |
| 🇪🇸 Español (Spanish)                          | [README_es.md](./README_es.md)       |
| 🇫🇷 Français (French)                          | [README_fr.md](./README_fr.md)       |
| 🇯🇵 日本語 (Japanese)                          | [README_jp.md](./README_jp.md)       |
| 🇰🇷 한국어 (Korean)                            | [README_kr.md](./README_kr.md)       |

### 🙏🏽 Créditos de tradução

Um agradecimento especial a [Mark Mind](https://www.markmind.dev/) por tornar estas traduções possíveis.

# Extensão Chrome do tatami-a11y

Uma extensão Chrome que audita os componentes de [tatami-a11y](https://github.com/chejholloway/tatami-a11y) em busca de problemas de acessibilidade. Ela escaneia a aba ativa atrás de componentes `tatami-a11y`, executa verificações de Axe automatizadas e mostra os resultados com snippets de correção acionáveis — por meio de um painel do DevTools ou de um popup, conforme o que melhor se adaptar à sua forma de trabalhar.

## ⚠️ Antes de instalar: isto requer uma versão de `tatami-a11y` que ainda não foi publicada

O scanner encontra os componentes procurando o atributo
`data-tatami-component` na página. **Esse atributo não existe na versão
atualmente publicada do `tatami-a11y` (1.2.0).** Até que uma versão da
biblioteca principal o adicione, esta extensão não encontrará nenhum componente
em uma página real que execute o pacote publicado — todo o resto (o painel,
o popup, a interface de auditoria, o gerador de snippets) funciona, mas a etapa
de detecção em si ainda não tem nada para detectar.

Esta é a única coisa real entre "construído e testado" e
"útil em um site real". Este trabalho está em andamento como uma mudança
separada e explicitamente revisada da biblioteca principal — veja
`DATA_ATTR_PROPOSAL.md` quando estiver disponível ou o issue de monitoramento do projeto.

## O que ela faz

Quando você abre o painel do DevTools ou clica no ícone da extensão em uma
página que usa componentes `tatami-a11y`, a extensão:

- Descobre componentes `tatami-a11y` por meio do `data-tatami-component` (aguardando a versão principal acima)
- Executa verificações do Axe contra cada componente usando as regras WCAG 2.1 AA/AAA e melhores práticas
- Mostra violações com os níveis de impacto e orientação do WCAG
- Gera snippets de código copiáveis para violações comuns
- Captura alertas de console específicos do `tatami-a11y` em um painel dedicado
- Fornece links rápidos para documentação, Storybook e sites de demonstração

Para o guia completo, consulte [USAGE.md](../../../USAGE.md).

## Estado atual

**Interfaces:** um painel do DevTools (principal) e um popup (secundário, para uma verificação rápida avulsa). Ambos compartilham a mesma lógica de verificação/auditoria.

**Implementado e testado:**

- Scanner de página com integração ao Axe-core
- Painel de auditoria com renderização sanitizada, gerenciamento de foco e suporte a movimento reduzido
- Gerador de snippets que cobre 10+ tipos de violações comuns
- Interceptor de alertas do console (buffer de 100 itens)
- Painel de links rápidos
- A interface própria da extensão auditada contra WCAG 2.2 AA — consulte `WCAG-2.2-AA-AUDIT-REPORT.md`
- 145 testes unitários/de integração, 14 testes E2E, todos passando; CI em verde em `main`

**Modelo de permissões:** apenas `activeTab` + `scripting`. Injeção sob demanda por meio do gatilho popup/painel — sem scripts de conteúdo sempre ativos, sem permissões de host.

**Limitações conhecidas, ditas com transparência:**

- Requer uma atualização não publicada do núcleo do `tatami-a11y` (`data-tatami-component`) para realmente detectar componentes — veja o aviso acima
- Testado especificamente contra o Chrome; outros navegadores Chromium (Edge, Brave) não foram testados
- Os limites dos buffers de alertas (50 no popup, 100 no interceptor) estão codificados em texto fixo e não são configuráveis
- Nenhum limite de cobertura é aplicado no CI

## Política de privacidade

Todo o processamento acontece localmente no seu navegador. Nada é transmitido para lugar nenhum. Consulte [PRIVACY.md](../../../PRIVACY.md).

## Instalação

```bash
pnpm install
```

Se você não tiver o pnpm: `npm install -g pnpm`

## Build

```bash
pnpm build
```

Gera a saída em `dist/`.

## Visualização

1. `pnpm build`
2. Chrome → `chrome://extensions`
3. Ative o modo de desenvolvedor
4. Load unpacked → selecione `dist/`

## Testes

```bash
pnpm test        # unidade/integração
pnpm e2e          # E2E do Playwright
pnpm typecheck
pnpm lint
```

## Arquivos-chave do projeto

- `extension/manifest.json` — manifesto MV3
- `extension/background.ts` — service worker, processamento de mensagens, injeção
- `extension/popup.ts` / `extension/panel.ts` — as duas interfaces
- `extension/scanner.ts` — scanner + integração do Axe
- `extension/audit-panel.ts` — lógica da interface de auditoria
- `extension/snippet-generator.ts`, `extension/warning-interceptor.ts`, `extension/quick-links.ts`
- `CHANGELOG.md` — histórico de versões (Keep a Changelog, Versionamento Semântico)

## Contribuição

Consulte [CONTRIBUTING.md](../../../CONTRIBUTING.md).

## Segurança

- Todo o conteúdo derivado da página do usuário é sanitizado com `escapeHtml` antes da renderização
- Falhas do Axe-core são capturadas, não lançadas
- Modelo de permissões mínimo; sem transporte de dados externo
- CSP definido para as páginas da extensão em `manifest.json`

---

Esta extensão é mantida ativamente. Contribuições são bem-vindas.

# Guia de Uso da Extensão tatami-a11y para Chrome

Este guia explica como usar a extensão tatami-a11y para Chrome para auditar a acessibilidade de componentes tatami-a11y em seus aplicativos web.

## Instalando a Extensão para Uso Local

A extensão pode ser carregada como uma extensão descompactada no Chrome para desenvolvimento e teste local. Consulte a [seção Preview do README.md](../../../README.md#preview) para etapas detalhadas de instalação.

Resumo rápido:

1. Compile a extensão: `pnpm build`
2. Abra o Chrome e navegue até `chrome://extensions`
3. Ative o modo do desenvolvedor
4. Clique em "Load unpacked" e selecione a pasta `dist/extension/`

## Escolhendo Entre Popup e Painel do DevTools

A extensão fornece dois pontos de entrada para auditoria de acessibilidade:

### Popup

- **Quando usar:** Varreduras rápidas em uma única página, quando você não tem o DevTools aberto
- **Como acessar:** Clique no ícone da extensão na barra de ferramentas do Chrome
- **Melhor para:** Verificações casuais, auditorias rápidas, usuários que preferem uma interface mais simples

### Painel do DevTools

- **Quando usar:** Durante o desenvolvimento ativo quando você já tem o DevTools aberto
- **Como acessar:** Abra o Chrome DevTools (F12 ou Cmd+Option+I), depois procure pelo painel "tatami-a11y Audit" na barra lateral do DevTools
- **Melhor para:** Fluxo de trabalho de desenvolvimento, varreduras repetidas durante a iteração de componentes, quando você já está depurando

Ambas as interfaces acessam a mesma lógica de varredura subjacente e compartilham a detecção de componentes, então os resultados são consistentes independentemente de qual você usar.

## Acionando uma Varredura e Lendo os Resultados

### Acionando uma Varredura

**A partir do Popup:**

1. Navegue até uma página com componentes tatami-a11y
2. Clique no ícone da extensão para abrir o popup
3. A varredura é executada automaticamente quando o popup é aberto

**A partir do Painel do DevTools:**

1. Abra o Chrome DevTools em uma página com componentes tatami-a11y
2. Selecione o painel "tatami-a11y Audit" na barra lateral
3. Clique no botão "Scan Page"

### Entendendo os Resultados da Varredura

Os resultados são organizados por componente, mostrando cada componente tatami-a11y encontrado na página com suas violações de acessibilidade.

**Níveis de Impacto:**

- **Crítico (Critical):** Problemas urgentes que bloqueiam o acesso para usuários com deficiência
- **Sério (Serious):** Barreiras significativas de acessibilidade
- **Moderado (Moderate):** Menos severo, mas ainda problemático
- **Menor (Minor):** Problemas cosméticos ou menores de acessibilidade

**Exibição do Componente:**
Cada componente mostra:

- Nome do componente (ex: "accordion", "button", "dialog")
- Número de violações (codificado por cores por severidade)
- Detalhes das violações com descrições

**Detalhes da Violação:**
Cada violação inclui:

- Badge de impacto (critical/serious/moderate/minor)
- Descrição do problema de acessibilidade
- Texto de ajuda explicando o problema
- Link de referência WCAG (para documentação oficial WCAG)
- Botões de ação: "Copy Fix" e "Inspect"

## Usando Snippets de Correção Gerados

A extensão gera snippets de código para corrigir problemas comuns de acessibilidade.

**Para usar um snippet de correção:**

1. Encontre uma violação nos resultados da varredura
2. Clique no botão "Copy Fix"
3. O texto do botão muda para "Copied!" temporariamente
4. Cole o snippet no seu código
5. Adapte o snippet para sua implementação específica do componente

**Exemplo:**
Para uma violação de contraste de cor, o snippet fornece:

```javascript
// Fix for: color-contrast (critical)
// Ensure foreground/background contrast >= 4.5:1 (AA) or 7:1 (AAA)
// Adjust colors to meet requirements

// Example - darken text on light background:
element.style.color = "#1a1a1a"; // Dark text
element.style.backgroundColor = "#fff"; // White background
```

O snippet inclui o requisito específico do WCAG e exemplos de correções que você pode adaptar ao seu código.

## Painel de Avisos do Console

A extensão inclui um interceptador de avisos do console que captura avisos específicos do tatami-a11y.

**O que ele captura:**

- Avisos especificamente de componentes tatami-a11y
- Avisos do desenvolvedor sobre problemas de acessibilidade
- Problemas de inicialização de componentes

**Por que é diferente dos resultados da varredura Axe:**

- Os resultados da varredura Axe detectam problemas estruturais de acessibilidade (labels ausentes, armadilhas de teclado, etc.)
- Os avisos do console capturam mensagens específicas do desenvolvedor tatami e problemas de componentes
- Use ambos juntos para depuração abrangente

**Lendo avisos do console:**

- Os avisos aparecem na seção "Console Warnings" do popup/painel
- Cada aviso mostra a mensagem, fonte e timestamp
- Ajuda a identificar problemas em nível de componente que o Axe pode perder

## Dashboard de Links Rápidos

A extensão fornece acesso rápido a recursos tatami-a11y no rodapé de ambos o popup e o painel.

**Links disponíveis:**

- **Storybook:** Exemplos interativos de componentes e documentação
- **Docs:** Documentação completa da API e guias de uso
- **Demo:** Site de demonstração ao vivo mostrando componentes tatami-a11y
- **Astro Demo:** Exemplo de integração com o framework Astro
- **Privacy:** Política de privacidade para a extensão

Esses links ajudam você a referenciar rapidamente a documentação enquanto depura problemas de acessibilidade.

## Exemplo Completo

Vamos percorrer um cenário realista: corrigindo um problema de acessibilidade em um componente de diálogo.

**Cenário:** Você tem um componente de diálogo que falha nas verificações de acessibilidade devido ao contraste de cor ruim.

**Passo 1: Compilar e carregar a extensão**

```bash
pnpm build
# Load dist/extension/ as unpacked extension in Chrome
```

**Passo 2: Abra seu aplicativo**
Navegue até a página com seu componente de diálogo no Chrome.

**Passo 3: Execute a varredura**

- Clique no ícone da extensão para abrir o popup
- A varredura é executada automaticamente

**Passo 4: Leia os resultados**
Você vê:

- Componente: "dialog" com 1 violação
- Impacto: "critical"
- Descrição: "Elements must have sufficient color contrast"
- Texto de ajuda explica o requisito de razão de contraste 4.5:1

**Passo 5: Obtenha a correção**

- Clique em "Copy Fix" na violação
- O snippet mostra:

```javascript
// Fix for: color-contrast (critical)
// Ensure foreground/background contrast >= 4.5:1 (AA) or 7:1 (AAA)
element.style.color = "#1a1a1a";
element.style.backgroundColor = "#fff";
```

**Passo 6: Aplique a correção**

- Atualize o CSS do seu componente de diálogo para usar as cores sugeridas
- Certifique-se de que seu texto e fundo atendam ao requisito de contraste

**Passo 7: Verifique a correção**

- Recarregue seu aplicativo
- Abra o popup da extensão novamente
- O componente de diálogo agora mostra "0 violations"

**Passo 8: Verifique avisos do console**

- Revise a seção "Console Warnings" para quaisquer problemas específicos do tatami
- Sem avisos relacionados ao seu componente de diálogo

**Resultado:** Seu componente de diálogo agora passa nas verificações de acessibilidade com contraste de cor adequado.

## Dicas para Uso Efetivo

1. **Varredura frequente:** Execute varreduras durante o desenvolvimento, não apenas antes da implantação
2. **Comece com crítico/sério:** Priorize corrigir violações de alto impacto primeiro
3. **Use ambas as interfaces:** Use o painel do DevTools durante o desenvolvimento, popup para verificações rápidas
4. **Verifique avisos do console:** Revise tanto os resultados Axe quanto os avisos do console para cobertura completa
5. **Referencie documentação WCAG:** Use os links WCAG fornecidos para entender profundamente os requisitos
6. **Teste com leitores de tela:** A extensão detecta problemas de código, mas teste com tecnologia assistiva real

## Solução de Problemas

**Extensão não carrega:**

- Certifique-se de que você executou `pnpm build` recentemente
- Verifique se você selecionou a pasta `dist/extension/`, não `dist/`
- Tente recarregar a extensão de chrome://extensions

**Varredura não encontra componentes:**

- Verifique se seus componentes têm o atributo `data-tatami-component`
- Verifique se a página realmente usa componentes tatami-a11y
- Certifique-se de que você está na aba correta (a extensão varre a aba ativa)

**Snippets de correção não funcionam:**

- Adapte o snippet para a estrutura específica do seu componente
- Verifique se o snippet tem como alvo o elemento correto
- Verifique a especificidade do CSS se os estilos não estiverem sendo aplicados

**Avisos do console não aparecem:**

- Certifique-se de que os componentes tatami-a11y estão realmente registrando avisos
- Verifique se o interceptador de avisos está ativo (automático com carregamento da extensão)
- Atualize a página após carregar a extensão

## Recursos Adicionais

- [Documentação da Extensão do Chrome](https://developer.chrome.com/docs/extensions/)
- [Diretrizes WCAG 2.1](https://www.w3.org/WAI/WCAG21/quickref/)
- [Documentação do Axe](https://www.deque.com/axe/)
- [Documentação tatami-a11y](https://tatami-a11y-docs.surge.sh)

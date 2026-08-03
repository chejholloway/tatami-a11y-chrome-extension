<p align="center">
  <img src="extension/public/logo.png" alt="logo tatami-a11y" width="120" />
</p>

## Lee este README en tu idioma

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

### 🙏🏽 Créditos de traducción

A special thanks to [Mark Mind](https://www.markmind.dev/) for making these translations possible.

# Extensión Chrome de tatami-a11y

Una extensión ligera de Chrome que proporciona un panel de auditoría de accesibilidad para componentes `tatami-a11y`. Inyecta un escáner en la pestaña activa, encuentra componentes `tatami-a11y`, ejecuta comprobaciones de accesibilidad Axe y muestra resultados accionables en una pequeña interfaz emergente.

## Para qué sirve este proyecto

Este repositorio es el contenedor construible de la extensión del navegador alrededor de la biblioteca de componentes `tatami-a11y`. No es la biblioteca en sí. En cambio, proporciona una extensión de Chrome que:

- descubre componentes `tatami-a11y` en la página web actual
- ejecuta comprobaciones Axe automatizadas en esos componentes
- muestra violaciones, niveles de impacto y orientación WCAG
- genera pequeños fragmentos de corrección en línea para problemas comunes de accesibilidad
- captura advertencias específicas de Tatami desde `console.warn`
- expone un panel de enlaces rápidos para documentación, storybook y demos

El objetivo es ayudar a los desarrolladores a auditar y mejorar la accesibilidad de los componentes de la interfaz de usuario Tatami mediante un flujo de trabajo de extensión del navegador.

## Estado actual

- El proyecto vive en la raíz del repositorio.
- Los archivos fuente están en `extension/`.
- La salida de compilación se escribe en `dist/`.
- `dist/` se ignora intencionadamente en git y no debe rastrearse.
- La extensión usa Manifest V3 y un script de servicio worker como background.
- `popup.html` se construye en la raíz de `dist/` para coincidir con la configuración del manifiesto.

## Qué espera lograr

- Proporcionar una experiencia de auditoría sin instalación para páginas de componentes Tatami.
- Mantener el alcance de permisos mínimo usando `activeTab` e inyección de scripts bajo demanda.
- Ofrecer un flujo de trabajo rápido para desarrolladores para escanear el contenido de la página sin scripts de contenido siempre activos.
- Mostrar tanto problemas de accesibilidad como advertencias específicas de Tatami en tiempo de ejecución.
- Ayudar a los equipos a mejorar componentes con orientaciones de corrección dirigidas y copiables.

## Instalación

Este repositorio usa `pnpm`.

```bash
pnpm install
```

Si aún no tienes instalado pnpm, instálalo globalmente primero:

```bash
npm install -g pnpm
```

## Build

El proceso de compilación compila TypeScript y empaqueta los puntos de entrada de la extensión.

```bash
pnpm build
```

Esto coloca los archivos de extensión en `dist/`. El `popup.html` compilado se emite en `dist/popup.html`, para que el manifiesto pueda cargarlo correctamente.

## Vista previa

Como se trata de una extensión de Chrome, la vista previa dentro del navegador se realiza cargando la extensión sin empaquetar desde `dist/`.

1. Ejecuta el build:
   ```bash
   pnpm build
   ```
2. Abre Chrome y ve a `chrome://extensions`.
3. Activa el modo desarrollador.
4. Haz clic en `Load unpacked` y selecciona la carpeta `dist/`.

## Pruebas

Las pruebas se implementan usando Vitest y los helpers de mock de extensión en `extension/test/`.

Ejecuta la suite de pruebas con:

```bash
pnpm vitest run --reporter=verbose
```

Si quieres un modo watch durante el desarrollo, usa:

```bash
pnpm vitest
```

## Archivos clave del proyecto

- `package.json` — scripts npm y declaraciones de dependencias
- `tsconfig.json` — configuraciones de compilación de TypeScript
- `vite.config.ts` — configuración de empaquetado y salida
- `extension/manifest.json` — manifiesto de extensión de Chrome
- `extension/background.ts` — manejador de mensajes del service worker y lógica de inyección
- `extension/popup.ts` — lógica de UI del popup y comportamiento en runtime
- `extension/scanner.ts` — escáner de página e integración de Axe
- `extension/audit-panel.ts` — lógica de UI del panel de auditoría
- `extension/warning-interceptor.ts` — captura de advertencias de consola
- `extension/quick-links.ts` — función de enlaces rápidos y estilos

## Estructura de directorios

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

## Contribuyendo

### Arreglar errores

1. Instala dependencias con `pnpm install`.
2. Haz tu cambio de código en `extension/` o en la configuración raíz.
3. Ejecuta las pruebas relevantes:
   - `pnpm vitest run --reporter=verbose`
4. Compila para verificar la ubicación de salida y la alineación del manifiesto:
   - `pnpm build`
5. Si cambias el manifiesto o las entradas de compilación, confirma que `dist/popup.html` existe y se referencia en `extension/manifest.json`.

### Añadiendo funciones

- Mantén el modelo de permisos de la extensión de Chrome mínimo.
- Prefiere la inyección de scripts bajo demanda en lugar de scripts de contenido siempre activos.
- Si agregas nuevos recursos accesibles por web, actualiza `extension/manifest.json` y confirma que se compilan en `dist/`.
- Evita rastrear archivos generados en git; solo comitea fuente y configuración.

### Estilo de código

- Sigue el estilo TypeScript / ESM existente en la raíz y en `extension/`.
- Mantén los nombres de API exportados estables si son usados por pruebas o importaciones del service worker.
- Importa explícitamente módulos con efectos secundarios cuando lo requiera el grafo de Vite.

## Notas para mantenedores

- `dist/` está intencionalmente ignorado y no debe ser comiteado.
- La extensión usa un repositorio de nivel raíz, no un repositorio git anidado dentro de `extension/`.
- Si necesitas regenerar la extensión para pruebas locales en Chrome, usa `pnpm build` y carga `dist/` como una extensión desempaquetada.
- El manifiesto está configurado para Manifest V3 y utiliza `service_worker`.

## Ideas de mejora

- Añade scripts `pnpm test` o `pnpm lint` para simplificar los flujos de trabajo comunes.
- Añade un README dedicado o documentación para el proceso de build y carga de la extensión.
- Añade pruebas de extremo a extremo reales para la extensión de Chrome usando Playwright o Puppeteer.
- Añade informes de cobertura para Vitest y mantén líneas base de cobertura.
- Mejora la UX del popup para los resultados de la auditoría de accesibilidad y el feedback de copia de snippets.

---

Si deseas, también puedo ayudar a escribir un `CONTRIBUTING.md` más pequeño o una plantilla de issue/PR para este repositorio.

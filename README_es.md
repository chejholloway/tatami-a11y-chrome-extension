<p align="center">
  <img src="extension/public/logo.png" alt="logo tatami-a11y" width="120" />
</p>

## Lee este README en tu idioma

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

### 🙏🏽 Créditos de traducción

Un agradecimiento especial a [Mark Mind](https://www.markmind.dev/) por hacer posible estas traducciones.

# Extensión Chrome de tatami-a11y

Una extensión de Chrome que proporciona auditoría de accesibilidad para componentes `tatami-a11y`. Escanea la pestaña activa en busca de componentes tatami-a11y, ejecuta comprobaciones de accesibilidad automatizadas con Axe, y muestra los hallazgos con fragmentos de código corregibles en una interfaz emergente.

## Lo que hace

Esta extensión envuelve la biblioteca de componentes `tatami-a11y` como una extensión del navegador. Cuando haces clic en el icono de la extensión en una página que usa componentes tatami-a11y, esta:

- Descubre componentes tatami-a11y por su atributo `data-tatami-component`
- Ejecuta comprobaciones de accesibilidad Axe contra cada componente usando reglas WCAG 2.1 AA/AAA y mejores prácticas
- Muestra violaciones con niveles de impacto (crítico, serio, moderado, menor) y orientación WCAG
- Genera fragmentos de código copiables para corregir problemas comunes de accesibilidad
- Captura advertencias de consola específicas de tatami en un panel dedicado
- Proporciona enlaces rápidos a documentación, Storybook y sitios de demostración

**[USAGE_es.md](USAGE_es.md)** — Guía para desarrolladores sobre el uso de la extensión

## Estado actual

**Características completamente implementadas:**

- Escáner de páginas con integración Axe-core (WCAG 2.1 AA/AAA + mejores prácticas)
- Panel de auditoría UI con escapeHtml sanitización, gestión de enfoque y soporte de movimiento reducido
- Generador de fragmentos con plantillas de corrección para 10+ tipos de violaciones comunes
- Interceptor de advertencias de consola para advertencias específicas de tatami (almacenado en búfer de 100 elementos)
- Panel de enlaces rápidos con enlaces a documentación, Storybook, demos, GitHub y npm

**Cobertura de pruebas:**

- 145 pruebas unitarias/de integración (143 pasando, 2 fallando en manejo de advertencias de popup)
- 14 pruebas E2E usando Playwright (12 pasando, 2 inestables debido a detección de ID de extensión)
- Compilación TypeScript: limpia (sin errores)
- Sistema de compilación: Vite + TypeScript, salida a `dist/`

**Modelo de permisos:**

- Usa solo permisos `activeTab` + `scripting`
- Inyección bajo demanda mediante activación de popup (sin scripts de contenido siempre activos)
- Sin permisos de host (el usuario debe abrir explícitamente el popup para escanear)

**Limitaciones conocidas:**

- Las pruebas E2E tienen fallas intermitentes en la detección de ID de extensión
- No hay Política de Seguridad de Contenido definida en el manifiesto
- No hay documento de política de privacidad (requerido para Chrome Web Store)
- Sin probar en navegadores Chromium no Chrome (Edge, Brave, etc.)
- Límite de advertencias codificado a 50 en popup, 100 en interceptor

## Instalación

Este repositorio usa `pnpm`.

```bash
pnpm install
```

Si aún no tienes pnpm instalado, instálalo globalmente primero:

```bash
npm install -g pnpm
```

## Compilación

El proceso de compilación compila TypeScript y agrupa los puntos de entrada de la extensión.

```bash
pnpm build
```

Esto genera los archivos de la extensión en `dist/`. El `popup.html` compilado se emite en `dist/extension/popup.html` para coincidir con la configuración del manifiesto.

## Vista previa

Debido a que esta es una extensión de Chrome, la vista previa dentro del navegador se maneja cargando la extensión desempaquetada desde `dist/`.

1. Ejecuta la compilación:
   ```bash
   pnpm build
   ```
2. Abre Chrome y ve a `chrome://extensions`.
3. Habilita el modo de desarrollador.
4. Haz clic en `Load unpacked` y selecciona la carpeta `dist/`.

## Pruebas

Ejecuta el conjunto de pruebas unitarias y de integración:

```bash
pnpm test
```

Ejecuta pruebas E2E con Playwright:

```bash
pnpm e2e
```

Verificación de tipos sin compilar:

```bash
pnpm typecheck
```

Analiza el código:

```bash
pnpm lint
```

## Archivos clave del proyecto

- `package.json` — scripts npm y declaraciones de dependencias
- `tsconfig.json` — configuración de compilación TypeScript
- `vite.config.ts` — configuración de agrupación y salida
- `extension/manifest.json` — manifiesto de extensión Chrome (Manifest V3)
- `extension/background.ts` — controlador de mensajes de service worker y lógica de inyección
- `extension/popup.ts` — UI de popup y comportamiento en tiempo de ejecución
- `extension/scanner.ts` — escáner de páginas e integración Axe
- `extension/audit-panel.ts` — lógica de UI del panel de auditoría
- `extension/snippet-generator.ts` — generación de fragmentos de corrección
- `extension/warning-interceptor.ts` — captura de advertencias de consola
- `extension/quick-links.ts` — función y estilos de enlaces rápidos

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
│   ├── test/
│   │   ├── setup.ts
│   │   ├── *.test.ts (pruebas unitarias/de integración)
│   │   └── e2e/ (pruebas Playwright)
│   └── public/
│       └── icons/ (16, 32, 48, 128 px)
├── README.md (y 8 traducciones)
└── dist/ (salida de compilación, ignorada por git)
```

## Contribuir

### Corregir errores

1. Instala dependencias con `pnpm install`.
2. Haz tu cambio de código en `extension/` o configuración raíz.
3. Ejecuta pruebas: `pnpm test` y `pnpm typecheck`.
4. Compila para verificar: `pnpm build`.
5. Carga la extensión desempaquetada desde `dist/` para pruebas manuales.

### Agregar características

- Mantén el alcance de permisos mínimo (prefiere `activeTab` sobre permisos más amplios).
- Usa inyección de scripts bajo demanda en lugar de scripts de contenido siempre activos.
- Si agregas recursos accesibles web, actualiza `extension/manifest.json`.
- Agrega pruebas para nueva funcionalidad (unitaria/de integración y E2E cuando sea aplicable).
- Asegúrate de que todo contenido derivado del usuario se sane con `escapeHtml` antes de renderizar.

### Estilo de código

- Sigue el estilo TypeScript / ESM existente.
- Mantén estables los nombres de API exportados si son usados por pruebas o service worker.
- Usa `escapeHtml` para cualquier contenido derivado de la página del usuario que se renderice en la UI de la extensión.

## Consideraciones de seguridad

- Todas las cadenas derivadas de la página del usuario (selectores, valores de atributos, contenido de texto) se sanitizan mediante `escapeHtml` antes de renderizar en popup.ts, audit-panel.ts y quick-links.ts
- Los fallos de Axe-core se capturan y devuelven arrays vacíos en lugar de lanzar errores
- El modelo de permisos es mínimo: solo `activeTab` + `scripting`
- No se envían datos a servidores externos; todo el procesamiento es local
- **Faltante:** Se debe agregar Política de Seguridad de Contenido en manifest.json antes del envío a la tienda

## Notas para mantenedores

- `dist/` se ignora deliberadamente en git y nunca debe comprometerse.
- La extensión usa Manifest V3 con un script de servicio worker de fondo.
- Las pruebas E2E usan Chromium de Playwright; pueden ser inestables debido al tiempo de detección de ID de extensión.
- La extensión se prueba específicamente contra Chrome; otros navegadores Chromium no están probados.

## Problemas conocidos

- 2 pruebas unitarias en popup.test.ts fallan debido a casos extremos de manejo de advertencias (discrepancias en longitud de array esperada)
- 2 pruebas E2E fallan intermitentemente debido a problemas de detección de ID de extensión en Playwright
- No hay documento de política de privacidad (requerido para el envío a Chrome Web Store)
- No hay Política de Seguridad de Contenido definida en manifest.json
- Los límites codificados (50 advertencias en popup, 100 en interceptor) deberían ser configurables
- No hay CONTRIBUTING.md o plantillas de issues/PR
- No se aplica umbral de cobertura en CI
- No hay proceso de versionado/changelog definido
- No se considera el manejo de desinstalación/actualización
- Compatibilidad entre navegadores (Edge, Brave, etc.) sin probar

## Lista de verificación de preparación para producción

**Bloqueadores (debe corregir antes del envío a la tienda):**

- Agregar documento de política de privacidad
- Agregar Política de Seguridad de Contenido a manifest.json
- Corregir 2 pruebas unitarias fallidas en popup.test.ts (manejo de advertencias)
- Corregir inestabilidad de pruebas E2E (detección de ID de extensión)
- Agregar CONTRIBUTING.md o sección de contribución
- Agregar plantillas de issues/PR

**Buenos tener (mejoran la calidad pero no bloquean):**

- Hacer configurables los límites de advertencias
- Aplicar umbral de cobertura en CI
- Definir proceso de versionado/changelog
- Probar en Edge/Brave/otros navegadores Chromium
- Considerar manejo de desinstalación/actualización
- Agregar script de lint a package.json (ya existe pero no documentado)
- Mejorar UX de popup para resultados de auditoría de accesibilidad
- Agregar cobertura E2E más completa

---

⚠️ **Nota de traducción:** Esta traducción se ha actualizado estructuralmente para coincidir con la nueva versión en inglés, pero la precisión técnica de las secciones nuevas no ha sido verificada por hablantes nativos. Se recomienda revisión antes de confiar completamente en esta traducción para decisiones técnicas.

Esta extensión se mantiene activamente. Las contribuciones son bienvenidas, especialmente para los bloqueadores de preparación para producción listados arriba.

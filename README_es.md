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

Una extensión de Chrome que proporciona auditoría de accesibilidad para componentes `tatami-a11y`. Escanea la pestaña activa en busca de componentes tatami-a11y, ejecuta comprobaciones de accesibilidad automatizadas con Axe y muestra los hallazgos con fragmentos de código corregibles.

La extensión ofrece dos interfaces: un **panel de DevTools** (principal, para flujos de trabajo de desarrollo activos) y una **ventana emergente (popup)** (secundaria, para escaneos rápidos puntuales). Para el recorrido completo, consulta [USAGE_es.md](USAGE_es.md).

## Lo que hace

Cuando abres el panel de DevTools o haces clic en el icono de la extensión en una página que usa componentes tatami-a11y, la extensión:

- Descubre componentes tatami-a11y por su atributo `data-tatami-component`
- Ejecuta comprobaciones de accesibilidad Axe contra cada componente usando reglas WCAG 2.1 AA/AAA y mejores prácticas
- Audita la UI de la propia extensión contra WCAG 2.2 AA (consulta [WCAG-2.2-AA-AUDIT-REPORT.md](WCAG-2.2-AA-AUDIT-REPORT.md))
- Muestra violaciones con niveles de impacto (crítico, serio, moderado, menor) y orientación WCAG
- Genera fragmentos de código copiables para corregir problemas comunes de accesibilidad
- Captura advertencias de consola específicas de tatami en un panel dedicado
- Proporciona enlaces rápidos a documentación, Storybook y sitios de demostración

## Estado actual

**[USAGE_es.md](USAGE_es.md)** — Guía para desarrolladores sobre el uso de la extensión

**Características completamente implementadas:**

- Panel de auditoría de DevTools con interfaz JetBrains Mono Nerd Font
- Interfaz de popup de acceso rápido para escaneos rápidos de página única
- Escáner de páginas con integración de Axe-core (WCAG 2.1 AA/AAA + mejores prácticas)
- UI del panel de auditoría con sanitización escapeHtml, gestión de enfoque y soporte de movimiento reducido
- Generador de fragmentos con plantillas de corrección para 10+ tipos de violaciones comunes
- Interceptor de advertencias de consola para advertencias específicas de tatami (almacenado en búfer de 100 elementos)
- Panel de enlaces rápidos con enlaces a documentación, Storybook, demos, GitHub y npm
- Auditoría WCAG 2.2 AA de la UI de la propia extensión (popup + panel de auditoría) — verificada limpia

**Cobertura de pruebas:**

- 145 pruebas unitarias/de integración (todas pasando)
- 14 pruebas E2E usando Playwright (todas pasando)
- Compilación TypeScript: limpia (sin errores)
- Sistema de compilación: Vite + TypeScript, salida a `dist/`
- CI: todos los trabajos en verde en `main` (lint, typecheck, pruebas unitarias, E2E, verificación de dependencias, validación de manifiesto)

**Modelo de permisos:**

- Usa solo permisos `activeTab` + `scripting`
- Inyección bajo demanda mediante la activación de popup/panel (sin scripts de contenido siempre activos)
- Sin permisos de host (el usuario debe abrir explícitamente el popup o el panel para escanear)

**Limitaciones conocidas:**

- Sin probar en navegadores Chromium no Chrome (Edge, Brave, etc.)
- Límite de advertencias codificado a 50 en popup, 100 en interceptor
- No se aplica umbral de cobertura en CI

## Política de privacidad

Esta extensión procesa todos los datos localmente en tu navegador. No se transmiten datos a servidores externos. Consulta [PRIVACY.md](PRIVACY.md) para más detalles.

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

Esto genera los archivos de la extensión en `dist/`. El `popup.html` compilado de emite en `dist/extension/popup.html` para coincidir con la configuración del manifiesto.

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

Ejecuta las pruebas E2E con Playwright:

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
- `tsconfig.json` — ajustes de compilación TypeScript
- `vite.config.ts` — configuración de agrupación y salida
- `extension/manifest.json` — manifiesto de extensión Chrome (Manifest V3)
- `extension/background.ts` — controlador de mensajes de service worker y lógica de inyección
- `extension/popup.ts` — UI del popup y comportamiento en tiempo de ejecución
- `extension/panel.ts` — UI del panel de auditoría de DevTools y comportamiento en tiempo de ejecución
- `extension/devtools.html` — página de registro de paneles de DevTools
- `extension/scanner.ts` — escáner de páginas e integración de Axe
- `extension/audit-panel.ts` — lógica de UI del panel de auditoría
- `extension/snippet-generator.ts` — generación de fragmentos de corrección
- `extension/warning-interceptor.ts` — captura de advertencias de consola
- `extension/quick-links.ts` — característica y estilos de enlaces rápidos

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
│   │   ├── *.test.ts (pruebas unitarias/integración)
│   │   └── e2e/ (pruebas Playwright)
│   └── dist/ (salida de compilación, ignorada por git)
├── README.md (y 8 traducciones)
├── USAGE.md (y 8 traducciones)
├── PRIVACY.md
├── CONTRIBUTING.md
└── WCAG-2.2-AA-AUDIT-REPORT.md
```

## Contribuir

Consulta [CONTRIBUTING.md](CONTRIBUTING.md) para la configuración de desarrollo, pautas de codificación e instrucciones de prueba.

## Consideraciones de seguridad

- Todas las cadenas derivadas de la página del usuario (selectores, valores de atributos, contenido de texto) se sanitizan mediante `escapeHtml` antes de renderizar en popup.ts, audit-panel.ts y quick-links.ts
- Los fallos de Axe-core se capturan y devuelven arrays vacíos en lugar de lanzar errores
- El modelo de permisos es mínimo: solo `activeTab` + `scripting`
- No se envían datos a servidores externos; todo el procesamiento es local
- La Política de Seguridad de Contenido está definida en `manifest.json` para las páginas de la extensión

## Notas para mantenedores

- `dist/` se ignora deliberadamente en git y nunca debe confirmarse.
- La extensión usa Manifest V3 con un script de service worker de fondo.
- Las pruebas E2E se ejecutan con Chromium de Playwright en modo headless y son estables en CI.
- La extensión se prueba específicamente contra Chrome; otros navegadores Chromium no están probados.

## Problemas conocidos

- Los límites codificados (50 advertencias en popup, 100 en interceptor) deberían ser configurables
- No se aplica umbral de cobertura en CI
- No hay proceso de versionado/changelog definido
- No se considera el manejo de desinstalación/actualización
- Compatibilidad entre navegadores (Edge, Brave, etc.) sin probar

## Lista de verificación de preparación para producción

**Bloqueadores (debes corregir antes del envío a la tienda):**

- Probar en navegadores Chromium que no sean Chrome (Edge, Brave, etc.)
- Definir el proceso de versionado/changelog
- Agregar manejo de desinstalación/actualización

**Buenos de tener (mejoran la calidad pero no bloquean):**

- Hacer configurables los límites de advertencias
- Aplicar umbral de cobertura en CI
- Mejorar la UX del popup para resultados de auditoría de accesibilidad
- Añadir una cobertura E2E más completa

---

Esta extensión se mantiene activamente. Las contribuciones son bienvenidas, especialmente para los bloqueadores de preparación para producción enumerados anteriormente.

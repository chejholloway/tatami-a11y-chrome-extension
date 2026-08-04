<p align="center">
  <img src="../../extension/public/logo.png" alt="logo tatami-a11y" width="120" />
</p>

## Lee este README en tu idioma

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

### 🙏🏽 Créditos de traducción

Un agradecimiento especial a [Mark Mind](https://www.markmind.dev/) por hacer posible estas traducciones.

# Extensión de Chrome tatami-a11y

Una extensión de Chrome que audita los componentes de [tatami-a11y](https://github.com/chejholloway/tatami-a11y) en busca de problemas de accesibilidad. Escanea la pestaña activa en busca de componentes `tatami-a11y`, ejecuta comprobaciones automáticas de Axe y muestra los hallazgos con fragmentos de código correctivos accionables — a través de un panel de DevTools o de una ventana emergente, lo que mejor se adapte a tu forma de trabajar.

## ⚠️ Antes de instalar: esto necesita una versión de `tatami-a11y` que aún no se ha publicado

El escáner encuentra los componentes buscando el atributo
`data-tatami-component` en la página. **Ese atributo no existe en el
`tatami-a11y` (1.2.0) actualmente publicado.** Hasta que una versión de la
biblioteca principal lo añada, esta extensión no encontrará ningún componente
en una página real que ejecute el paquete publicado — todo lo demás (el panel,
la ventana emergente, la interfaz de auditoría, el generador de fragmentos)
funciona, pero el paso de detección en sí no tiene nada que detectar.

Esta es la única cosa real que separa "construido y probado" de
"útil en un sitio real". Se está trabajando en ello como un cambio
separado y explícitamente revisado de la biblioteca principal — consulta
`DATA_ATTR_PROPOSAL.md` una vez que exista o el issue de seguimiento del proyecto.

## Lo que hace

Cuando abres el panel de DevTools o haces clic en el icono de la extensión en
una página que usa componentes `tatami-a11y`, la extensión:

- Descubre componentes `tatami-a11y` mediante `data-tatami-component` (pendiente de la versión principal anterior)
- Ejecuta comprobaciones de Axe contra cada componente usando las reglas WCAG 2.1 AA/AAA y las mejores prácticas
- Muestra las violaciones con sus niveles de impacto y la guía de WCAG
- Genera fragmentos de código copiables para violaciones comunes
- Captura advertencias de consola específicas de `tatami-a11y` en un panel dedicado
- Proporciona enlaces rápidos a la documentación, Storybook y sitios de demostración

Para ver el recorrido completo, consulta [USAGE_es.md](../usage/USAGE_es.md).

## Estado actual

- **Interfaces:** un panel de DevTools (principal) y una ventana emergente (secundaria, para un escaneo rápido puntual). Ambos comparten la misma lógica de escaneo/auditoría.

**Implementado y probado:**

- Escáner de páginas con integración de Axe-core
- Panel de auditoría con renderizado saneado, gestión de enfoque y soporte de movimiento reducido
- Generador de fragmentos que cubre 10+ tipos de violaciones comunes
- Interceptor de advertencias de consola (almacenado en búfer de 100 elementos)
- Panel de enlaces rápidos
- La interfaz propia de la extensión auditada contra WCAG 2.2 AA — consulta `WCAG-2.2-AA-AUDIT-REPORT.md`
- 145 pruebas unitarias/de integración, 14 pruebas E2E, todas aprobadas; CI en verde en `main`

**Modelo de permisos:** solo `activeTab` + `scripting`. Inyección bajo demanda mediante el disparador de la ventana emergente o del panel — sin scripts de contenido siempre activos, sin permisos de host.

**Limitaciones conocidas, expuestas con claridad:**

- Requiere una actualización no publicada del núcleo de `tatami-a11y` (`data-tatami-component`) para detectar realmente los componentes — consulta la advertencia anterior
- Probado específicamente contra Chrome; los demás navegadores Chromium (Edge, Brave) aún no se han probado
- Los límites del búfer de advertencias (50 en la ventana emergente, 100 en el interceptor) están codificados y no son configurables
- No se aplica un umbral de cobertura en CI

## Privacidad

Todos los procesos se ejecutan localmente en tu navegador. No se transmite nada a ninguna parte. Consulta [PRIVACY.md](../../../PRIVACY.md).

## Instalación

```bash
pnpm install
```

Si no tienes pnpm: `npm install -g pnpm`

## Compilación

```bash
pnpm build
```

Se genera la salida en `dist/`.

## Vista previa

1. `pnpm build`
2. Chrome → `chrome://extensions`
3. Activa el modo de desarrollador
4. Load unpacked → selecciona `dist/`

## Pruebas

```bash
pnpm test        # unidades/integración
pnpm e2e          # E2E de Playwright
pnpm typecheck
pnpm lint
```

## Archivos clave del proyecto

- `extension/manifest.json` — manifiesto MV3
- `extension/background.ts` — service worker, manejo de mensajes, inyección
- `extension/popup.ts` / `extension/panel.ts` — las dos interfaces
- `extension/scanner.ts` — escáner + integración de Axe
- `extension/audit-panel.ts` — lógica de la interfaz de auditoría
- `extension/snippet-generator.ts`, `extension/warning-interceptor.ts`, `extension/quick-links.ts`
- `CHANGELOG.md` — historial de versiones (Keep a Changelog, Versionado Semántico)

## Contribuir

Consulta [CONTRIBUTING.md](../../../CONTRIBUTING.md).

## Seguridad

- Todo el contenido derivado de una página de usuario se desinfecta mediante `escapeHtml` antes de transmitirse
- Los fallos de Axe-core se capturan, no se lanzan
- Modelo de permisos mínimo; sin transmisión de datos
- CSP definida para las páginas de la extensión en `manifest.json`

---

Esta extensión se mantiene activamente. Se agradece contribuciones.

# Guía de Uso de la Extensión tatami-a11y para Chrome

Esta guía explica cómo usar la extensión tatami-a11y para Chrome para auditar la accesibilidad de componentes tatami-a11y en sus aplicaciones web.

## Instalando la Extensión para Uso Local

La extensión se puede cargar como una extensión desempaquetada en Chrome para desarrollo y pruebas locales. Consulte la [sección Preview de README.md](../../../README.md#preview) para pasos detallados de instalación.

Resumen rápido:

1. Compile la extensión: `pnpm build`
2. Abra Chrome y navegue a `chrome://extensions`
3. Habilite el modo de desarrollador
4. Haga clic en "Load unpacked" y seleccione la carpeta `dist/extension/`

## Elegir Entre Popup y Panel de DevTools

La extensión proporciona dos puntos de entrada para la auditoría de accesibilidad:

### Popup

- **Cuándo usar:** Escaneos rápidos en una sola página, cuando no tiene DevTools abierto
- **Cómo acceder:** Haga clic en el icono de la extensión en la barra de herramientas de Chrome
- **Mejor para:** Verificaciones casuales, auditorías rápidas, usuarios que prefieren una interfaz más simple

### Panel de DevTools

- **Cuándo usar:** Durante el desarrollo activo cuando ya tiene DevTools abierto
- **Cómo acceder:** Abra Chrome DevTools (F12 o Cmd+Option+I), luego busque el panel "tatami-a11y Audit" en la barra lateral de DevTools
- **Mejor para:** Flujo de trabajo de desarrollo, escaneos repetidos durante la iteración de componentes, cuando ya está depurando

Ambas interfaces acceden a la misma lógica de escaneo subyacente y comparten la detección de componentes, por lo que los resultados son consistentes independientemente de cuál use.

## Activar un Escaneo y Leer Resultados

### Activar un Escaneo

**Desde Popup:**

1. Navegue a una página con componentes tatami-a11y
2. Haga clic en el icono de la extensión para abrir el popup
3. El escaneo se ejecuta automáticamente cuando se abre el popup

**Desde Panel de DevTools:**

1. Abra Chrome DevTools en una página con componentes tatami-a11y
2. Seleccione el panel "tatami-a11y Audit" de la barra lateral
3. Haga clic en el botón "Scan Page"

### Entender los Resultados del Escaneo

Los resultados se organizan por componente, mostrando cada componente tatami-a11y encontrado en la página con sus violaciones de accesibilidad.

**Niveles de Impacto:**

- **Crítico (Critical):** Problemas urgentes que bloquean el acceso para usuarios con discapacidades
- **Serio (Serious):** Barreras significativas de accesibilidad
- **Moderado (Moderate):** Menos severo pero aún problemático
- **Menor (Minor):** Problemas cosméticos o menores de accesibilidad

**Visualización del Componente:**
Cada componente muestra:

- Nombre del componente (ej: "accordion", "button", "dialog")
- Número de violaciones (codificado por colores por severidad)
- Detalles de violaciones con descripciones

**Detalles de Violación:**
Cada violación incluye:

- Insignia de impacto (critical/serious/moderate/minor)
- Descripción del problema de accesibilidad
- Texto de ayuda explicando el problema
- Enlace de referencia WCAG (a documentación oficial WCAG)
- Botones de acción: "Copy Fix" e "Inspect"

## Usar Snippets de Corrección Generados

La extensión genera fragmentos de código para corregir problemas comunes de accesibilidad.

**Para usar un snippet de corrección:**

1. Encuentre una violación en los resultados del escaneo
2. Haga clic en el botón "Copy Fix"
3. El texto del botón cambia a "Copied!" temporalmente
4. Pegue el snippet en su código
5. Adapte el snippet a su implementación específica del componente

**Ejemplo:**
Para una violación de contraste de color, el snippet proporciona:

```javascript
// Fix for: color-contrast (critical)
// Ensure foreground/background contrast >= 4.5:1 (AA) or 7:1 (AAA)
// Adjust colors to meet requirements

// Example - darken text on light background:
element.style.color = "#1a1a1a"; // Dark text
element.style.backgroundColor = "#fff"; // White background
```

El snippet incluye el requisito específico de WCAG y ejemplos de correcciones que puede adaptar a su código.

## Panel de Advertencias de Consola

La extensión incluye un interceptor de advertencias de consola que captura advertencias específicas de tatami-a11y.

**Lo que captura:**

- Advertencias específicamente de componentes tatami-a11y
- Advertencias del desarrollador sobre problemas de accesibilidad
- Problemas de inicialización de componentes

**Por qué es diferente de los resultados del escaneo Axe:**

- Los resultados del escaneo Axe detectan problemas estructurales de accesibilidad (etiquetas faltantes, trampas de teclado, etc.)
- Las advertencias de consola capturan mensajes específicos del desarrollador tatami y problemas de componentes
- Use ambos juntos para depuración completa

**Leer advertencias de consola:**

- Las advertencias aparecen en la sección "Console Warnings" del popup/panel
- Cada advertencia muestra el mensaje, fuente y marca de tiempo
- Ayuda a identificar problemas a nivel de componente que Axe podría perder

## Panel de Enlaces Rápidos

La extensión proporciona acceso rápido a recursos tatami-a11y en el pie de página tanto del popup como del panel.

**Enlaces disponibles:**

- **Storybook:** Ejemplos interactivos de componentes y documentación
- **Docs:** Documentación completa de API y guías de uso
- **Demo:** Sitio de demostración en vivo mostrando componentes tatami-a11y
- **Astro Demo:** Ejemplo de integración con el framework Astro
- **Privacy:** Política de privacidad para la extensión

Estos enlaces le ayudan a referenciar rápidamente la documentación mientras depura problemas de accesibilidad.

## Ejemplo Completo

Recorramos un escenario realista: corrigiendo un problema de accesibilidad en un componente de diálogo.

**Escenario:** Tiene un componente de diálogo que falla las verificaciones de accesibilidad debido a un contraste de color deficiente.

**Paso 1: Compilar y cargar la extensión**

```bash
pnpm build
# Load dist/extension/ as unpacked extension in Chrome
```

**Paso 2: Abra su aplicación**
Navegue a la página con su componente de diálogo en Chrome.

**Paso 3: Ejecute el escaneo**

- Haga clic en el icono de la extensión para abrir el popup
- El escaneo se ejecuta automáticamente

**Paso 4: Lea los resultados**
Usted ve:

- Componente: "dialog" con 1 violación
- Impacto: "critical"
- Descripción: "Elements must have sufficient color contrast"
- Texto de ayuda explica el requisito de relación de contraste 4.5:1

**Paso 5: Obtenga la corrección**

- Haga clic en "Copy Fix" en la violación
- El snippet muestra:

```javascript
// Fix for: color-contrast (critical)
// Ensure foreground/background contrast >= 4.5:1 (AA) or 7:1 (AAA)
element.style.color = "#1a1a1a";
element.style.backgroundColor = "#fff";
```

**Paso 6: Aplique la corrección**

- Actualice el CSS de su componente de diálogo para usar los colores sugeridos
- Asegúrese de que su texto y fondo cumplan el requisito de contraste

**Paso 7: Verifique la corrección**

- Recargue su aplicación
- Abra el popup de la extensión nuevamente
- El componente de diálogo ahora muestra "0 violations"

**Paso 8: Verifique advertencias de consola**

- Revise la sección "Console Warnings" para cualquier problema específico de tatami
- Sin advertencias relacionadas con su componente de diálogo

**Resultado:** Su componente de diálogo ahora pasa las verificaciones de accesibilidad con contraste de color adecuado.

## Consejos para Uso Efectivo

1. **Escaneo frecuente:** Ejecute escaneos durante el desarrollo, no solo antes del despliegue
2. **Comience con crítico/serio:** Priorice corregir violaciones de alto impacto primero
3. **Use ambas interfaces:** Use el panel de DevTools durante el desarrollo, popup para verificaciones rápidas
4. **Verifique advertencias de consola:** Revise tanto resultados Axe como advertencias de consola para cobertura completa
5. **Referencie documentación WCAG:** Use los enlaces WCAG proporcionados para entender los requisitos profundamente
6. **Pruebe con lectores de pantalla:** La extensión captura problemas de código, pero pruebe con tecnología asistiva real

## Solución de Problemas

**La extensión no carga:**

- Asegúrese de haber ejecutado `pnpm build` recientemente
- Verifique que seleccionó la carpeta `dist/extension/`, no `dist/`
- Intente recargar la extensión desde chrome://extensions

**El escaneo no encuentra componentes:**

- Verifique que sus componentes tengan el atributo `data-tatami-component`
- Verifique que la página realmente use componentes tatami-a11y
- Asegúrese de estar en la pestaña correcta (la extensión escanea la pestaña activa)

**Los snippets de corrección no funcionan:**

- Adapte el snippet a la estructura específica de su componente
- Verifique que el snippet apunte al elemento correcto
- Verifique la especificidad de CSS si los estilos no se aplican

**Las advertencias de consola no aparecen:**

- Asegúrese de que los componentes tatami-a11y realmente registren advertencias
- Verifique que el interceptor de advertencias esté activo (automático con carga de extensión)
- Actualice la página después de cargar la extensión

## Recursos Adicionales

- [Documentación de Extensión de Chrome](https://developer.chrome.com/docs/extensions/)
- [Directrices WCAG 2.1](https://www.w3.org/WAI/WCAG21/quickref/)
- [Documentación de Axe](https://www.deque.com/axe/)
- [Documentación tatami-a11y](https://tatami-a11y-docs.surge.sh)

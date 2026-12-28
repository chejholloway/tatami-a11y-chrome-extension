// axe-core assigns itself to `window.axe` when it loads. Imported before
// axe-core, this remembers the page's own copy so content.ts can put it back.
export const pageAxe = Object.getOwnPropertyDescriptor(window, "axe");

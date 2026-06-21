/**
 * Detecta se o código roda num navegador comum (dev), e não dentro do CEF do
 * FiveM. No CEF existe `window.invokeNative`; no navegador, não.
 * @returns {boolean}
 */
export default function isBrowser() {
  return typeof window !== "undefined" && !window.invokeNative;
}

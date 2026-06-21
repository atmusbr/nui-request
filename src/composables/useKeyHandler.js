import { onMounted, onBeforeUnmount } from "vue";

const handlers = new Map();
let listenerCount = 0;

function handleKeydown(event) {
  const arr = handlers.get(event.key.toLowerCase());
  if (arr) arr.forEach((fn) => fn(event));
}

/**
 * Registra um handler global de teclado (keydown). Auto-remove no unmount.
 * @param {string} key - Nome da tecla (ex.: "Escape").
 * @param {(event: KeyboardEvent) => void} callback
 */
export function useKeyHandler(key, callback) {
  let registered = false;

  onMounted(() => {
    const k = key.toLowerCase();
    if (!handlers.has(k)) handlers.set(k, []);
    handlers.get(k).push(callback);
    registered = true;
    listenerCount++;
    if (listenerCount === 1) window.addEventListener("keydown", handleKeydown);
  });

  onBeforeUnmount(() => {
    if (!registered) return;
    const k = key.toLowerCase();
    const arr = handlers.get(k);
    if (!arr) return;
    const i = arr.indexOf(callback);
    if (i !== -1) arr.splice(i, 1);
    if (arr.length === 0) handlers.delete(k);
    listenerCount--;
    if (listenerCount <= 0) {
      window.removeEventListener("keydown", handleKeydown);
      listenerCount = 0;
    }
    registered = false;
  });
}

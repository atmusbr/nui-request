import { ref } from "vue";

/**
 * Estado reativo de tema. Aqui só usamos `grayscale` (preenchido por
 * `registerTheme` quando a cor principal é dessaturada).
 */
export const theme = ref({
  grayscale: false,
});

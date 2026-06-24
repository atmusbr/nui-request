<script setup>
import { ref, onMounted } from "vue";
import registerTheme from "@utils/registerTheme";
import fetchNui from "@utils/fetchNui";
import { theme } from "@stores/theme";
import { useNuiEvent } from "@composables/useNuiEvent";
import { useKeyHandler } from "@composables/useKeyHandler";

const display = ref(false);
const title = ref("");
const message = ref("");

const respond = async (accept) => {
  if (accept) await fetchNui("Success");
  else await fetchNui("Failure");
  display.value = false;
};

useNuiEvent("Open", (payload) => {
  const { Title, Message } = payload;
  title.value = Title;
  message.value = Message;
  display.value = true;
});

useNuiEvent("Close", () => {
  display.value = false;
});

useNuiEvent("Y", () => respond(true));
useNuiEvent("U", () => respond(false));

useKeyHandler("Escape", () => {
  display.value = false;
});

onMounted(() => {
  registerTheme({
    main: {
      rgb: true,
      fromTo: true,
      hover: true,
      grayscaleCheck: true,
      default: "#5865f2",
    },
    mainText: { rgb: true, default: "#ffffff" },
    "accept-letter": { rgb: true, default: "#dcffe9" },
    "accept-background": { rgb: true, default: "#3fa466" },
    "reject-letter": { rgb: true, default: "#ffe8e8" },
    "reject-background": { rgb: true, default: "#ad4443" },
  });
});
</script>

<template>
  <Transition name="fade-down">
    <div
      v-if="display"
      class="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
    >
      <div
        class="w-[30rem] p-6 rounded-lg text-center bg-default overflow-hidden relative"
      >
        <div
          class="absolute top-0 left-0 w-full h-full z-0 pointer-events-none opacity-50"
        >
          <div
            class="absolute -top-28 -left-24 w-48 h-48 opacity-40"
            :class="
              theme.grayscale
                ? 'bg-shadow-circle-grayscale'
                : 'bg-shadow-circle'
            "
          ></div>
          <div
            class="absolute -top-14 -left-12 w-48 h-48 opacity-20"
            :class="
              theme.grayscale
                ? 'bg-shadow-circle-grayscale'
                : 'bg-shadow-circle'
            "
          ></div>
          <div
            class="absolute -bottom-12 -right-7 w-44 h-44 opacity-25"
            :class="
              theme.grayscale
                ? 'bg-shadow-circle-grayscale'
                : 'bg-shadow-circle'
            "
          ></div>
          <div
            class="absolute -bottom-16 -right-14 w-48 h-48 opacity-15"
            :class="
              theme.grayscale
                ? 'bg-shadow-circle-grayscale'
                : 'bg-shadow-circle'
            "
          ></div>
        </div>
        <h1 class="text-xl px-2 font-semibold relative">{{ title }}</h1>
        <p
          class="text-white/70 text-sm mt-2 px-4 relative"
          v-html="message"
        ></p>
        <div class="flex items-center gap-4 mt-6 relative font-medium">
          <div
            class="flex-1 rounded-md py-3 px-3 text-reject-letter bg-reject-background"
          >
            Rejeitar ( U )
          </div>
          <div
            class="flex-1 rounded-md py-3 px-3 text-accept-letter bg-accept-background"
          >
            Aceitar ( Y )
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

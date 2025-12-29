<script setup>
import bullionThumb from "@/assets/bullion-thumb.png";
import bullionLogo from "@/assets/bullion-logo.png";

defineProps({
  panelColor: {
    type: String,
    default: "#2E74B2",
  },
});
</script>

<template>
  <div class="min-h-screen flex">
    <!-- Left Panel - Blue Background with Logo -->
    <div
      class="hidden lg:flex lg:w-2/5 relative overflow-hidden flex-col items-center justify-center"
      :style="{ backgroundColor: panelColor }"
    >
      <!-- Small Logo at Top -->
      <div class="absolute top-15 left-12 z-10">
        <img
          :src="bullionThumb"
          alt="Bullion Ecosystem"
          class="h-[32px] w-[104px] object-contain"
        />
      </div>

      <!-- Big Centered Logo -->
      <div class="absolute -top-14 bottom-1/2 -left-56">
        <img
          :src="bullionLogo"
          alt="Bullion Logo"
          class="max-w-[605px] max-h-[552px] object-contain opacity-25"
        />
      </div>
    </div>

    <!-- Right Panel - Form Content -->
    <div class="flex-1 bg-white flex items-center justify-center p-8 lg:p-12 overflow-y-auto">
      <div class="w-full max-w-lg">
        <slot />
      </div>
    </div>
  </div>
</template>

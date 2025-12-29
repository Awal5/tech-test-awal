<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";
import AuthLayout from "@/components/layout/AuthLayout.vue";

const route = useRoute();

// Determine if current route uses auth layout
const isAuthLayout = computed(() => route.meta.layout === "auth");
const panelColor = computed(() => route.meta.panelColor || "#2E74B2");
</script>

<template>
  <!-- Auth Layout for Login and Register -->
  <AuthLayout v-if="isAuthLayout" :panelColor="panelColor">
    <router-view />
  </AuthLayout>

  <!-- Default Layout for Dashboard and other pages -->
  <router-view v-else />
</template>

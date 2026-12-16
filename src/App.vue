<template>
  <div class="min-h-screen flex flex-col bg-bg text-ink">
    <SiteHeader />
    <main id="main-content" class="flex-1" tabindex="-1">
      <RouterView />
    </main>
    <SiteFooter />
  </div>
</template>

<script setup>
import { RouterView } from 'vue-router';
import SiteHeader from './components/layout/SiteHeader.vue';
import SiteFooter from './components/layout/SiteFooter.vue';
import { useTheme } from './composables/useTheme';

// Initialize light/dark theme + OS preference listener at root
useTheme();
</script>

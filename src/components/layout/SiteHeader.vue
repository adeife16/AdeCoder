<template>
  <header class="sticky top-0 z-40 bg-bg border-b border-line">
    <a href="#main-content" class="skip-link">Skip to main content</a>

    <div class="editorial-container flex items-center justify-between gap-6 h-16 sm:h-[4.5rem]">
      <!-- Wordmark -->
      <RouterLink
        to="/"
        class="font-display font-semibold text-lg sm:text-xl tracking-[-0.03em] text-ink hover:text-accent-text transition-colors duration-200 ease-editorial no-underline"
        aria-label="Opeyemi P. Dada — Home"
      >
        Opeyemi P. Dada
      </RouterLink>

      <!-- Desktop Navigation & Theme Toggle -->
      <div class="hidden md:flex items-center gap-8">
        <nav aria-label="Primary navigation">
          <ul class="flex items-center gap-7 list-none m-0 p-0">
            <li v-for="link in navLinks" :key="link.path">
              <RouterLink
                :to="link.path"
                :aria-current="isCurrent(link.path) ? 'page' : undefined"
                class="relative py-1 text-[0.9375rem] no-underline transition-colors duration-200 ease-editorial"
                :class="
                  isCurrent(link.path)
                    ? 'text-ink font-medium'
                    : 'text-muted hover:text-accent-text'
                "
              >
                {{ link.label }}
                <span
                  v-if="isCurrent(link.path)"
                  class="absolute left-0 right-0 -bottom-[1px] h-[1.5px] bg-accent"
                  aria-hidden="true"
                ></span>
              </RouterLink>
            </li>
          </ul>
        </nav>

        <span class="h-4 w-px bg-line" aria-hidden="true"></span>

        <button
          type="button"
          @click="toggleTheme"
          :aria-pressed="isDark"
          :aria-label="isDark ? 'Switch to light theme' : 'Switch to dark theme'"
          class="meta-mono text-muted hover:text-accent-text transition-colors duration-200 ease-editorial inline-flex items-center gap-2 py-1"
        >
          <span
            class="inline-block w-2 h-2 rounded-full border border-current transition-colors"
            :class="isDark ? 'bg-ink' : 'bg-transparent'"
            aria-hidden="true"
          ></span>
          <span>{{ isDark ? 'Light' : 'Dark' }}</span>
        </button>
      </div>

      <!-- Mobile Controls -->
      <div class="flex md:hidden items-center gap-4">
        <button
          type="button"
          @click="toggleTheme"
          :aria-pressed="isDark"
          :aria-label="isDark ? 'Switch to light theme' : 'Switch to dark theme'"
          class="meta-mono text-muted hover:text-accent-text transition-colors py-1"
        >
          {{ isDark ? 'Light' : 'Dark' }}
        </button>

        <button
          type="button"
          @click="mobileOpen = !mobileOpen"
          :aria-expanded="mobileOpen"
          aria-controls="mobile-navigation"
          class="meta-mono text-ink hover:text-accent-text transition-colors py-1"
        >
          {{ mobileOpen ? 'Close' : 'Menu' }}
        </button>
      </div>
    </div>

    <!-- Mobile Navigation Drawer -->
    <nav
      v-if="mobileOpen"
      id="mobile-navigation"
      aria-label="Mobile navigation"
      class="md:hidden border-t border-line bg-bg"
    >
      <ul class="editorial-container py-5 space-y-1 list-none m-0">
        <li v-for="link in navLinks" :key="link.path">
          <RouterLink
            :to="link.path"
            @click="mobileOpen = false"
            :aria-current="isCurrent(link.path) ? 'page' : undefined"
            class="flex items-center justify-between py-2.5 border-b border-line last:border-b-0 font-display text-2xl tracking-[-0.025em] no-underline transition-colors"
            :class="
              isCurrent(link.path)
                ? 'text-accent-text font-medium'
                : 'text-ink hover:text-accent-text'
            "
          >
            <span>{{ link.label }}</span>
            <span
              v-if="isCurrent(link.path)"
              class="w-1.5 h-1.5 rounded-full bg-accent"
              aria-hidden="true"
            ></span>
          </RouterLink>
        </li>
      </ul>
    </nav>
  </header>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue';
import { useRoute, RouterLink } from 'vue-router';
import { navLinks } from '../../router';
import { useTheme } from '../../composables/useTheme';

const route = useRoute();
const { isDark, toggleTheme } = useTheme();
const mobileOpen = ref(false);

function isCurrent(path) {
  return route.path === path;
}

function handleKeydown(event) {
  if (event.key === 'Escape' && mobileOpen.value) {
    mobileOpen.value = false;
  }
}

onMounted(() => window.addEventListener('keydown', handleKeydown));
onUnmounted(() => window.removeEventListener('keydown', handleKeydown));

watch(
  () => route.fullPath,
  () => {
    mobileOpen.value = false;
  }
);
</script>

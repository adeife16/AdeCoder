<template>
  <header
    class="fixed top-0 left-0 w-full z-40 transition-all duration-300"
    :class="scrolled ? 'backdrop-blur-xl bg-white/80 dark:bg-gray-900/90 shadow-lg' : 'bg-transparent'"
  >
    <div class="max-w-7xl mx-auto px-6 lg:px-8">
      <div class="flex justify-between items-center h-16 lg:h-20">
        <!-- Logo / Brand -->
        <a href="#hero" class="group flex items-center space-x-2">
          <div class="relative">
            <h1 class="text-2xl lg:text-3xl font-display font-bold text-indigo-600 dark:text-indigo-400">
              Opeyemi
            </h1>
            <div class="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-600 dark:bg-indigo-400 group-hover:w-full transition-all duration-300"></div>
          </div>
        </a>

        <!-- Desktop Navigation -->
        <nav class="hidden md:flex items-center space-x-1 lg:space-x-2">
          <a
            v-for="link in links"
            :key="link.href"
            :href="link.href"
            @click="setActiveLink(link.href)"
            class="relative px-4 py-2 text-sm lg:text-base font-medium text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200 group"
          >
            {{ link.label }}
            <span 
              class="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo-600 dark:bg-indigo-400 group-hover:w-full transition-all duration-300"
              :class="activeLink === link.href ? 'w-full' : ''"
            ></span>
          </a>
        </nav>

        <!-- Right Side Controls -->
        <div class="flex items-center space-x-3">
          <!-- Theme Toggle with smooth transition -->
          <button
            @click="toggleDark"
            class="relative p-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300 overflow-hidden group"
            aria-label="Toggle theme"
          >
            <div class="relative w-5 h-5">
              <transition name="rotate">
                <svg
                  v-if="!isDark"
                  key="moon"
                  class="absolute inset-0 w-5 h-5 text-gray-700"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                  />
                </svg>
                <svg
                  v-else
                  key="sun"
                  class="absolute inset-0 w-5 h-5 text-yellow-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              </transition>
            </div>
          </button>

          <!-- Mobile menu toggle with hamburger animation -->
          <button
            class="md:hidden p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 transition-all duration-300 shadow-lg hover:shadow-xl"
            @click="isOpen = !isOpen"
            aria-label="Toggle menu"
          >
            <div class="w-5 h-5 flex flex-col justify-center items-center">
              <span
                class="block w-5 h-0.5 bg-white transition-all duration-300"
                :class="isOpen ? 'rotate-45 translate-y-1' : '-translate-y-1'"
              ></span>
              <span
                class="block w-5 h-0.5 bg-white transition-all duration-300"
                :class="isOpen ? 'opacity-0' : 'opacity-100'"
              ></span>
              <span
                class="block w-5 h-0.5 bg-white transition-all duration-300"
                :class="isOpen ? '-rotate-45 -translate-y-1' : 'translate-y-1'"
              ></span>
            </div>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Navigation with slide animation -->
    <transition name="slide">
      <nav
        v-if="isOpen"
        class="md:hidden border-t border-gray-200 dark:border-gray-800 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl"
      >
        <div class="max-w-7xl mx-auto px-6 py-4 space-y-1">
          <a
            v-for="(link, index) in links"
            :key="link.href"
            :href="link.href"
            @click="handleMobileClick(link.href)"
            class="block px-4 py-3 rounded-xl font-medium text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all duration-200"
            :style="{ animationDelay: `${index * 50}ms` }"
          >
            {{ link.label }}
          </a>
        </div>
      </nav>
    </transition>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";

const isOpen = ref(false);
const isDark = ref(false);
const scrolled = ref(false);
const activeLink = ref("#hero");

const toggleDark = () => {
  isDark.value = !isDark.value;
  document.documentElement.classList.toggle("dark", isDark.value);
  localStorage.setItem("theme", isDark.value ? "dark" : "light");
};

const setActiveLink = (href) => {
  activeLink.value = href;
};

const handleMobileClick = (href) => {
  setActiveLink(href);
  isOpen.value = false;
};

const handleScroll = () => {
  scrolled.value = window.scrollY > 20;
};

const links = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

onMounted(() => {
  // Check for saved theme preference
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    isDark.value = true;
    document.documentElement.classList.add("dark");
  }
  
  window.addEventListener("scroll", handleScroll);
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>

<style scoped>
/* Slide animation for mobile menu */
.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.slide-enter-from {
  opacity: 0;
  transform: translateY(-10px);
}

.slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* Rotate animation for theme toggle */
.rotate-enter-active,
.rotate-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.rotate-enter-from {
  opacity: 0;
  transform: rotate(-180deg) scale(0.5);
}

.rotate-leave-to {
  opacity: 0;
  transform: rotate(180deg) scale(0.5);
}

.rotate-enter-to,
.rotate-leave-from {
  opacity: 1;
  transform: rotate(0deg) scale(1);
}
</style>
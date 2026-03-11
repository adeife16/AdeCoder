<template>
  <div class="fixed top-0 left-0 w-full z-50 px-4 py-4 sm:px-6 lg:px-8 pointer-events-none transition-all duration-500" :class="scrolled ? 'py-2' : 'py-4'">
    <header
      class="max-w-5xl mx-auto rounded-2xl pointer-events-auto transition-all duration-500"
      :class="[
        scrolled 
          ? 'glass dark:glass-dark ring-1 ring-black/5 dark:ring-white/10 shadow-lg backdrop-blur-xl bg-white/60 dark:bg-dark-card/60' 
          : 'bg-transparent'
      ]"
    >
      <div class="px-5">
        <div class="flex justify-between items-center h-16">
          <!-- Logo / Brand -->
          <a href="#hero" class="group flex items-center space-x-2 relative overflow-hidden" aria-label="Home">
            <div class="relative flex items-center">
              <span class="text-2xl font-display font-bold text-slate-800 dark:text-white transition-colors duration-300">
                Opeyemi<span class="text-primary dark:text-primary-light">.</span>
              </span>
              <!-- Hover effect underline -->
              <span class="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-primary to-brand-gradientEnd group-hover:w-full transition-all duration-500 ease-out"></span>
            </div>
          </a>

          <!-- Desktop Navigation -->
          <nav class="hidden md:flex flex-1 justify-center items-center space-x-1">
            <a
              v-for="link in links"
              :key="link.href"
              :href="link.href"
              @click="setActiveLink(link.href)"
              class="relative px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300 group"
              :class="activeLink === link.href ? 'text-primary dark:text-primary-light' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'"
            >
              <span class="relative z-10">{{ link.label }}</span>
              <!-- Background indicator for active link -->
              <span 
                v-if="activeLink === link.href"
                class="absolute inset-0 bg-primary/10 dark:bg-primary-light/10 rounded-xl -z-10 transition-all duration-300"
              ></span>
              <!-- Hover background for inactive links -->
              <span 
                v-else
                class="absolute inset-0 bg-slate-100 dark:bg-slate-800/50 rounded-xl opacity-0 group-hover:opacity-100 -z-10 transition-all duration-300"
              ></span>
            </a>
          </nav>

          <!-- Right Side Controls -->
          <div class="flex items-center space-x-2">
            <!-- Theme Toggle with smooth morphing transition -->
            <button
              @click="toggleDark"
              class="relative p-2.5 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors duration-300 group focus:outline-none focus:ring-2 focus:ring-primary/50"
              aria-label="Toggle theme"
            >
              <div class="relative w-5 h-5 flex items-center justify-center overflow-hidden">
                <transition name="theme-fade">
                  <svg
                    v-if="!isDark"
                    class="absolute w-5 h-5 group-hover:text-amber-500 transition-colors duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                  </svg>
                  <svg
                    v-else
                    class="absolute w-5 h-5 group-hover:text-amber-400 transition-colors duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </transition>
              </div>
            </button>

            <!-- Mobile menu toggle button -->
            <button
              class="md:hidden relative p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors duration-300 focus:outline-none"
              @click="isOpen = !isOpen"
              aria-label="Toggle menu"
            >
              <div class="w-5 h-5 flex flex-col justify-center items-center gap-1.5">
                <span class="block w-5 h-[2px] bg-current rounded-full transition-all duration-300 origin-center" :class="isOpen ? 'rotate-45 translate-y-[8px]' : ''"></span>
                <span class="block w-5 h-[2px] bg-current rounded-full transition-all duration-300" :class="isOpen ? 'opacity-0 translate-x-3' : 'opacity-100'"></span>
                <span class="block w-5 h-[2px] bg-current rounded-full transition-all duration-300 origin-center" :class="isOpen ? '-rotate-45 -translate-y-[8px]' : ''"></span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </header>

    <!-- Mobile Navigation Overlay -->
    <transition name="mobile-menu">
      <div 
        v-if="isOpen" 
        class="fixed inset-x-4 top-24 md:hidden rounded-2xl p-4 glass-dark pointer-events-auto origin-top"
      >
        <nav class="flex flex-col space-y-1">
          <a
            v-for="(link, index) in links"
            :key="link.href"
            :href="link.href"
            @click="handleMobileClick(link.href)"
            class="block px-4 py-3 rounded-xl font-medium transition-all duration-300 animate-slideRight opacity-0"
            :class="[
              activeLink === link.href 
                ? 'bg-primary/10 dark:bg-primary-light/10 text-primary dark:text-primary-light' 
                : 'text-slate-600 dark:text-slate-300 hover:bg-white/10 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white'
            ]"
            :style="{ animationDelay: `${index * 50}ms`, animationFillMode: 'forwards' }"
          >
            {{ link.label }}
          </a>
        </nav>
      </div>
    </transition>
  </div>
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
/* Theme toggle fade/scale animation */
.theme-fade-enter-active,
.theme-fade-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.theme-fade-enter-from {
  opacity: 0;
  transform: rotate(-90deg) scale(0.5);
}

.theme-fade-leave-to {
  opacity: 0;
  transform: rotate(90deg) scale(0.5);
}

.theme-fade-enter-to,
.theme-fade-leave-from {
  opacity: 1;
  transform: rotate(0deg) scale(1);
}

/* Mobile menu dropdown animation */
.mobile-menu-enter-active {
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.mobile-menu-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.mobile-menu-enter-from {
  opacity: 0;
  transform: scaleY(0.95) translateY(-10px);
}

.mobile-menu-leave-to {
  opacity: 0;
  transform: scaleY(0.95) translateY(-10px);
}
</style>
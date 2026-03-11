<template>
  <section class="py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900 relative overflow-hidden transition-colors duration-500" id="contact" ref="sectionRef">
    <!-- Decorative background elements -->
    <div class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPC9zdmc+')] opacity-20 dark:opacity-5 mix-blend-overlay pointer-events-none"></div>
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-96 bg-primary/5 dark:bg-primary/2 rounded-full blur-[120px] pointer-events-none"></div>

    <div class="max-w-4xl mx-auto relative z-10 text-center">
      <!-- Section Header -->
      <div 
        class="transition-all duration-1000 transform"
        :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
      >
        <span class="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary dark:bg-primary-dark/30 dark:text-primary-light font-semibold text-xs tracking-widest uppercase mb-4">
          Connect
        </span>
        <h2 class="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-slate-900 dark:text-white mb-6">
          Ready to Collaborate?
        </h2>
        <p class="text-slate-600 dark:text-slate-400 mb-12 text-lg sm:text-xl font-light max-w-2xl mx-auto">
          Whether you have a freelance project, a partnership idea, or you just want to talk tech—I'm always open to connecting with like-minded individuals.
        </p>
      </div>

      <!-- Contact Action Card -->
      <div 
        class="glass-panel max-w-3xl mx-auto rounded-3xl p-8 sm:p-12 shadow-2xl transition-all duration-1000 delay-200 transform"
        :class="isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'"
      >
        <div class="flex flex-col sm:flex-row flex-wrap justify-center gap-4 sm:gap-6 relative z-10">
          
          <a
            href="mailto:dadaadeife@gmail.com"
            class="group relative inline-flex justify-center items-center overflow-hidden rounded-2xl p-0.5 w-full sm:w-auto min-w-[160px]"
          >
            <span class="absolute inset-0 bg-gradient-to-r from-primary via-purple-500 to-primary group-hover:bg-[length:200%_auto] duration-500"></span>
            <span class="relative flex items-center justify-center gap-3 w-full h-full bg-white dark:bg-slate-900 px-6 py-4 rounded-[14px] font-semibold text-slate-900 dark:text-white transition-colors group-hover:bg-transparent group-hover:text-white">
              <svg class="w-5 h-5 text-primary group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M4 4h16v16H4z" fill="none"/><path d="M20 4H4v16h16V4zM5.99 6h12.02L12 11.99 5.99 6zm12.01 12H6V8l6 6 6-6v10z"/></svg>
              Email Me
            </span>
          </a>

          <a
            href="https://wa.me/2348118671802"
            target="_blank"
            rel="noopener noreferrer"
            class="group relative inline-flex justify-center items-center overflow-hidden rounded-2xl p-0.5 w-full sm:w-auto min-w-[160px]"
          >
            <span class="absolute inset-0 bg-gradient-to-r from-emerald-400 via-emerald-500 to-emerald-400 group-hover:bg-[length:200%_auto] duration-500"></span>
            <span class="relative flex items-center justify-center gap-3 w-full h-full bg-white dark:bg-slate-900 px-6 py-4 rounded-[14px] font-semibold text-slate-900 dark:text-white transition-colors group-hover:bg-transparent group-hover:text-white">
              <svg class="w-5 h-5 text-emerald-500 group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 32 32"><path d="M16.008 3C9.373 3 4 8.373 4 15.008c0 2.65.869 5.097 2.34 7.08L4 29l7.195-2.32A12.918 12.918 0 0016.008 27c6.635 0 12.008-5.373 12.008-11.992C28.016 8.373 22.643 3 16.008 3zM16 25c-2.22 0-4.28-.647-6.02-1.75l-.43-.27-4.3 1.39L7.5 21.5l-.28-.44A10.973 10.973 0 015 15c0-6.07 4.93-11 11-11s11 4.93 11 11-4.93 11-11 11zm5.68-7.1c-.31-.15-1.84-.91-2.13-1.01-.29-.1-.5-.15-.7.15-.2.29-.8 1.01-.99 1.21-.18.2-.37.22-.68.08-.31-.15-1.32-.48-2.51-1.53-.93-.83-1.55-1.85-1.73-2.16-.18-.3-.02-.46.14-.61.15-.15.31-.35.46-.53.15-.18.2-.31.31-.51.1-.2.05-.39-.03-.53-.08-.15-.7-1.68-.96-2.3-.25-.6-.5-.52-.7-.53-.18-.01-.39-.01-.6-.01-.2 0-.53.07-.81.39-.28.31-1.07 1.05-1.07 2.56s1.1 2.96 1.26 3.17c.15.2 2.13 3.27 5.17 4.59.72.31 1.29.49 1.73.63.73.23 1.39.2 1.91.13.58-.09 1.84-.75 2.1-1.48.26-.73.26-1.35.18-1.48-.08-.13-.28-.2-.58-.34z"/></svg>
              WhatsApp
            </span>
          </a>

        </div>

        <!-- Social Connect Row -->
        <div class="mt-12 pt-8 border-t border-slate-100 dark:border-white/5 flex flex-col items-center gap-4">
          <p class="text-sm font-medium text-slate-500 uppercase tracking-widest">Also available on</p>
          <div class="flex justify-center gap-6">
            <a
              href="https://twitter.com/adecoder"
              target="_blank"
              rel="noopener noreferrer"
              class="w-12 h-12 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-blue-500 hover:text-white transition-all duration-300 hover:-translate-y-1"
              aria-label="Twitter Profile"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.29 4.29 0 001.88-2.37 8.55 8.55 0 01-2.71 1.03 4.27 4.27 0 00-7.27 3.9A12.1 12.1 0 013 5.1a4.27 4.27 0 001.32 5.69 4.21 4.21 0 01-1.94-.54v.05a4.28 4.28 0 003.42 4.2 4.3 4.3 0 01-1.93.07 4.28 4.28 0 004 2.97A8.57 8.57 0 012 19.54a12.07 12.07 0 006.56 1.92c7.88 0 12.2-6.53 12.2-12.2 0-.18 0-.36-.01-.53A8.6 8.6 0 0022.46 6z"/></svg>
            </a>
            
            <a
              href="https://github.com/adeife16"
              target="_blank"
              rel="noopener noreferrer"
              class="w-12 h-12 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-900 border border-transparent dark:hover:border-slate-700 hover:text-white transition-all duration-300 hover:-translate-y-1"
              aria-label="GitHub Profile"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12 0C5.373 0 0 5.373 0 12a11.999 11.999 0 008.207 11.385c.6.111.82-.26.82-.577 0-.285-.011-1.04-.016-2.04-3.338.725-4.042-1.611-4.042-1.611-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.73.083-.73 1.205.085 1.84 1.238 1.84 1.238 1.071 1.835 2.809 1.305 3.494.998.108-.775.418-1.305.762-1.605-2.665-.303-5.467-1.332-5.467-5.93 0-1.31.469-2.382 1.235-3.222-.124-.304-.536-1.523.117-3.176 0 0 1.008-.322 3.3 1.23a11.5 11.5 0 013.005-.404 11.5 11.5 0 013.005.404c2.29-1.552 3.296-1.23 3.296-1.23.655 1.653.243 2.872.12 3.176.77.84 1.233 1.912 1.233 3.222 0 4.61-2.807 5.624-5.48 5.92.43.37.814 1.1.814 2.22 0 1.605-.015 2.9-.015 3.293 0 .32.216.694.825.576A12 12 0 0024 12c0-6.627-5.373-12-12-12z" clip-rule="evenodd"/></svg>
            </a>
          </div>
        </div>
      </div>

      <!-- Footer Branding -->
      <p 
        class="mt-20 text-sm font-medium text-slate-500 dark:text-slate-400 font-display tracking-wide transition-all duration-1000 delay-500 transform"
        :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
      >
        &copy; {{ new Date().getFullYear() }} Opeyemi Dada. Engineered with code and coffee <span class="text-rose-500">&hearts;</span>
      </p>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import { useIntersectionObserver } from '@vueuse/core';

const sectionRef = ref(null);
const isVisible = ref(false);

useIntersectionObserver(
  sectionRef,
  ([{ isIntersecting }]) => {
    if (isIntersecting && !isVisible.value) {
      isVisible.value = true;
    }
  },
  { threshold: 0.1 }
);
</script>

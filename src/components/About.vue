<template>
  <section
    id="about"
    class="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-dark relative overflow-hidden transition-colors duration-500"
    ref="sectionRef"
  >
    <!-- Premium Decorative Elements -->
    <div class="absolute top-0 right-0 w-[40rem] h-[40rem] bg-indigo-500/10 dark:bg-indigo-500/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
    <div class="absolute bottom-0 left-0 w-[30rem] h-[30rem] bg-purple-500/10 dark:bg-purple-500/5 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>
    
    <div class="max-w-6xl mx-auto relative z-10">
      <!-- Section Header -->
      <div 
        class="text-center mb-16 transition-all duration-1000 transform"
        :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
      >
        <span class="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary dark:bg-primary-dark/30 dark:text-primary-light font-semibold text-xs tracking-widest uppercase mb-4">
          Discover
        </span>
        <h2 class="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-slate-900 dark:text-white mb-6">
          Who I Am
        </h2>
      </div>

      <!-- Bento Grid Layout -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        <!-- Image / Visual Identity (Spans 5 cols on lg) -->
        <div 
          class="lg:col-span-5 relative group transition-all duration-1000 delay-100 transform"
          :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
        >
          <div class="h-full w-full glass-panel rounded-3xl p-3 relative overflow-hidden flex flex-col items-center justify-center min-h-[400px]">
            <div class="absolute inset-0 bg-gradient-to-br from-primary/20 to-purple-500/20 group-hover:scale-110 transition-transform duration-700"></div>
            <img
              src="../assets/OP.png"
              alt="Opeyemi working"
              class="relative z-10 w-full h-full object-cover rounded-2xl shadow-lg border border-white/10 grayscale-[20%] group-hover:grayscale-0 transition-all duration-500"
            />
            
            <!-- Floating Badge -->
            <div class="absolute bottom-6 -right-2 lg:-right-6 glass !bg-white/90 dark:!bg-slate-900/90 py-3 px-5 rounded-2xl shadow-xl flex items-center gap-3 animate-float whitespace-nowrap z-20">
              <span class="relative flex h-3 w-3">
                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span class="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
              <span class="text-sm font-bold text-slate-800 dark:text-slate-200">Open to work</span>
            </div>
          </div>
        </div>

        <!-- Content Area (Spans 7 cols on lg) -->
        <div class="lg:col-span-7 flex flex-col gap-6">
          
          <!-- Bio Card -->
          <div 
            class="flex-1 glass-panel rounded-3xl p-8 sm:p-10 transition-all duration-1000 delay-200 transform"
            :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
          >
            <h3 class="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mb-6">
              Engineering with purpose.
            </h3>
            <div class="space-y-5 text-slate-600 dark:text-slate-400 text-lg leading-relaxed font-body font-light">
              <p>
                I'm a <strong class="text-slate-900 dark:text-white font-medium">fullstack software developer</strong> with a profound focus on building robust, scalable backend systems and intuitive frontend interfaces. I specialize in <span class="text-primary dark:text-primary-light font-medium">Laravel</span>, <span class="text-primary dark:text-primary-light font-medium">Node.js</span>, and <span class="text-primary dark:text-primary-light font-medium">Vue/React</span>.
              </p>
              <p>
                From high-performance CRMs to real-time data processing apps, I craft clean, modular code and efficient databases designed for the modern cloud.
              </p>
            </div>
          </div>

          <!-- Stats Grid -->
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-6">
            <div 
              class="glass-panel rounded-3xl p-6 text-center hover:-translate-y-1 transition-all duration-700 hover:duration-300 delay-300 transform"
              :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
            >
              <div class="text-4xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-500">4+</div>
              <div class="text-sm text-slate-500 dark:text-slate-400 font-medium mt-2">Years Exp.</div>
            </div>
            <div 
              class="glass-panel rounded-3xl p-6 text-center hover:-translate-y-1 transition-all duration-700 hover:duration-300 delay-400 transform"
              :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
            >
              <div class="text-4xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-500">10+</div>
              <div class="text-sm text-slate-500 dark:text-slate-400 font-medium mt-2">Projects</div>
            </div>
            <div 
              class="glass-panel rounded-3xl p-6 flex flex-col justify-center items-center group transition-all duration-1000 delay-500 transform col-span-2 sm:col-span-1"
              :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
            >
              <a
                :href="resumeUrl"
                download="OpeyemiDada_Resume.pdf"
                class="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-light group-hover:bg-primary group-hover:text-white transition-all duration-300 mb-3"
                aria-label="Download CV"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </a>
              <span class="text-sm text-slate-600 dark:text-slate-300 font-medium group-hover:text-primary dark:group-hover:text-primary-light transition-colors">Resume</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import { useIntersectionObserver } from '@vueuse/core';
import resumeUrl from '../assets/docs/OpeyemiDada.pdf';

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
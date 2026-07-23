<template>
  <section
    id="hero"
    class="relative min-h-screen flex items-center justify-center pt-20 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gray-50 dark:bg-dark transition-colors duration-500"
  >
    <!-- Modern Deep Ambient Background Elements -->
    <div class="fixed inset-0 overflow-hidden pointer-events-none z-0">
      <!-- Glow Orb 1 -->
      <div 
        class="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full opacity-30 dark:opacity-20 blur-[100px] bg-gradient-to-r from-primary to-purple-500 animate-float"
        style="animation-duration: 20s;"
      ></div>
      <!-- Glow Orb 2 -->
      <div 
        class="absolute top-[20%] -right-[15%] w-[60%] h-[60%] rounded-full opacity-20 dark:opacity-15 blur-[120px] bg-gradient-to-l from-emerald-400 to-primary animate-float"
        style="animation-duration: 25s; animation-delay: -5s;"
      ></div>
      <div class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPC9zdmc+')] opacity-20 dark:opacity-5 mix-blend-overlay pointer-events-none"></div>
    </div>

    <!-- Main Content -->
    <div class="relative z-10 w-full max-w-6xl mx-auto flex flex-col items-center text-center">
      

      <!-- Main Headline Flow -->
      <div class="space-y-4 mb-8">
        <h1 class="text-5xl sm:text-7xl md:text-8xl lg:text-[7rem] font-display font-bold tracking-tight text-slate-900 dark:text-white leading-[1.1] animate-fadeInUp" style="animation-delay: 100ms;">
          Hello, I'm <br class="md:hidden" />
          <span class="text-gradient relative">
            Opeyemi
            <!-- Decorative underline for name -->
            <svg class="absolute w-full h-3 -bottom-1 left-0 text-primary opacity-50 dark:opacity-70" viewBox="0 0 100 10" preserveAspectRatio="none">
              <path d="M0 5 Q 50 10 100 5" stroke="currentColor" stroke-width="3" fill="none" />
            </svg>
          </span>
        </h1>
      </div>

      <!-- Subheadline -->
      <p class="max-w-3xl text-lg sm:text-xl md:text-2xl text-slate-600 dark:text-slate-400 font-body animate-fadeInUp font-light leading-relaxed mb-12" style="animation-delay: 200ms;">
        I engineer <strong class="font-medium text-slate-900 dark:text-slate-200">beautiful</strong>, performant digital experiences. Transforming complex problems into elegant, user-centric solutions.
      </p>

      <!-- CTA Action Group -->
      <div class="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto animate-fadeInUp" style="animation-delay: 300ms;">
        <!-- Primary CTA with glow effect -->
        <div class="relative group w-full sm:w-auto">
          <div class="absolute -inset-1 bg-gradient-to-r from-primary to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-60 transition duration-500 group-hover:duration-200"></div>
          <a
            href="#projects"
            class="relative flex items-center justify-center gap-3 w-full sm:w-auto px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold rounded-2xl hover:scale-[1.02] transition-transform duration-300"
          >
            Explore My Work
            <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
        
        <!-- Secondary CTA -->
        <a
          href="#contact"
          class="w-full sm:w-auto px-8 py-4 bg-white/50 dark:bg-slate-800/50 backdrop-blur-md border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold rounded-2xl hover:bg-white dark:hover:bg-slate-800 transition-all duration-300 hover:shadow-lg text-center"
        >
          Let's Talk
        </a>

        <!-- Download Resume CTA -->
        <a
          :href="resumeUrl"
          download="OpeyemiDada_Resume.pdf"
          target="_blank"
          class="w-full sm:w-auto px-8 py-4 bg-white/50 dark:bg-slate-800/50 backdrop-blur-md border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold rounded-2xl hover:bg-white dark:hover:bg-slate-800 transition-all duration-300 hover:shadow-lg flex items-center justify-center gap-2"
        >
          <span>My Resume</span>
          <!-- <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg> -->
        </a>
      </div>

      <!-- Social Links Row -->
      <div class="flex items-center justify-center gap-6 mt-16 animate-fadeInUp" style="animation-delay: 400ms;">
        <a
          v-for="social in socials"
          :key="social.name"
          :href="social.url"
          :aria-label="social.name"
          class="group relative text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary-light transition-colors duration-300"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div class="absolute inset-0 bg-primary/10 rounded-full scale-0 group-hover:scale-150 transition-transform duration-300 -z-10"></div>
          <component :is="social.icon" class="w-6 h-6 transform group-hover:-translate-y-1 transition-transform duration-300" />
        </a>
      </div>
    </div>

    <!-- Scroll Down Indicator -->
    <!-- <a
      href="#about"
      class="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-400 hover:text-primary dark:hover:text-primary-light transition-colors duration-300 group z-20 animate-fadeInUp"
      style="animation-delay: 600ms;"
      aria-label="Scroll to About section"
    >
      <span class="text-xs font-medium tracking-widest uppercase">Scroll</span>
      <div class="w-6 h-10 border-2 border-current rounded-full flex justify-center p-1">
        <div class="w-1 h-2 bg-current rounded-full animate-bounce"></div>
      </div>
    </a> -->
  </section>
</template>

<script setup>
import { h } from 'vue';
import resumeUrl from '../assets/docs/OpeyemiDada.pdf';

// Social media icons as simple SVG components
const GithubIcon = () => h('svg', {
  fill: 'currentColor',
  viewBox: '0 0 24 24',
  xmlns: 'http://www.w3.org/2000/svg'
}, [
  h('path', {
    d: 'M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z'
  })
]);

const LinkedinIcon = () => h('svg', {
  fill: 'currentColor',
  viewBox: '0 0 24 24',
  xmlns: 'http://www.w3.org/2000/svg'
}, [
  h('path', {
    d: 'M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z'
  })
]);

const TwitterIcon = () => h('svg', {
  fill: 'currentColor',
  viewBox: '0 0 24 24',
  xmlns: 'http://www.w3.org/2000/svg'
}, [
  h('path', {
    d: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z'
  })
]);

const socials = [
  { name: 'GitHub', url: 'https://github.com', icon: GithubIcon },
  { name: 'LinkedIn', url: 'https://linkedin.com', icon: LinkedinIcon },
  { name: 'Twitter', url: 'https://twitter.com', icon: TwitterIcon },
];
</script>

<style scoped>
/* Scoped styles omitted, leveraging global Tailwind config animations for better performance and consistency */
</style>
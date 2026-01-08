<template>
  <section
    id="hero"
    class="relative min-h-screen flex items-center justify-center px-6 md:px-12 overflow-hidden bg-white dark:bg-gray-900"
  >
    <!-- Animated Background Elements -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        v-for="i in 6"
        :key="i"
        class="absolute rounded-full bg-indigo-100 dark:bg-indigo-900/20 animate-float"
        :style="{
          width: `${Math.random() * 300 + 100}px`,
          height: `${Math.random() * 300 + 100}px`,
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          animationDelay: `${i * 0.5}s`,
          animationDuration: `${Math.random() * 10 + 15}s`
        }"
      ></div>
    </div>

    <!-- Main Content -->
    <div class="relative z-10 max-w-5xl mx-auto">
      <div class="text-center space-y-8">
        <!-- Greeting with staggered animation -->
        <div class="space-y-2 animate-fadeInUp">
          <p class="text-indigo-600 dark:text-indigo-400 text-lg md:text-xl font-medium tracking-wide">
            Hello, I'm
          </p>
          <h1 class="text-6xl md:text-7xl lg:text-8xl font-display font-bold text-gray-900 dark:text-white">
            Opeyemi
          </h1>
        </div>

        <!-- Role/Title with delay -->
        <div class="animate-fadeInUp animation-delay-200">
          <p class="text-2xl md:text-3xl lg:text-4xl font-medium text-gray-700 dark:text-gray-300 max-w-3xl mx-auto leading-tight">
            Innovative software developer shaping seamless, beautiful experiences
          </p>
        </div>

        <!-- CTA Buttons with delay -->
        <div class="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6 animate-fadeInUp animation-delay-400">
          <a
            href="#projects"
            class="group relative px-8 py-4 bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 overflow-hidden"
          >
            <span class="relative z-10 flex items-center gap-2">
              View My Work
              <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </a>
          
          <a
            href="#contact"
            class="px-8 py-4 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 border-2 border-gray-200 dark:border-gray-700"
          >
            Get In Touch
          </a>
        </div>

        <!-- Social Links with delay -->
        <div class="flex items-center justify-center gap-4 pt-8 animate-fadeInUp animation-delay-600">
          <a
            v-for="social in socials"
            :key="social.name"
            :href="social.url"
            :aria-label="social.name"
            class="p-3 bg-gray-100 dark:bg-gray-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/30 text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-xl transition-all duration-300 hover:-translate-y-1"
            target="_blank"
            rel="noopener noreferrer"
          >
            <component :is="social.icon" class="w-5 h-5" />
          </a>
        </div>
      </div>
    </div>

    <!-- Scroll Down Indicator -->
    <a
      href="#about"
      class="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-300 group"
      aria-label="Scroll to About section"
    >
      <div class="flex flex-col items-center gap-2 animate-bounce">
        <span class="text-sm font-medium">Scroll Down</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="group-hover:translate-y-1 transition-transform duration-300"
        >
          <path d="M12 5v14M19 12l-7 7-7-7" />
        </svg>
      </div>
    </a>
  </section>
</template>

<script setup>
import { h } from 'vue';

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
/* Fade in up animation */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fadeInUp {
  animation: fadeInUp 0.8s ease-out forwards;
  opacity: 0;
}

.animation-delay-200 {
  animation-delay: 0.2s;
}

.animation-delay-400 {
  animation-delay: 0.4s;
}

.animation-delay-600 {
  animation-delay: 0.6s;
}

/* Floating animation for background elements */
@keyframes float {
  0%, 100% {
    transform: translateY(0) translateX(0) scale(1);
    opacity: 0.05;
  }
  25% {
    transform: translateY(-30px) translateX(20px) scale(1.1);
    opacity: 0.08;
  }
  50% {
    transform: translateY(-60px) translateX(-20px) scale(1);
    opacity: 0.05;
  }
  75% {
    transform: translateY(-30px) translateX(-40px) scale(0.9);
    opacity: 0.03;
  }
}

.animate-float {
  animation: float linear infinite;
}

/* Bounce animation (Tailwind default) */
@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

.animate-bounce {
  animation: bounce 2s ease-in-out infinite;
}
</style>
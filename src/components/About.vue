<template>
  <section
    id="about"
    class="py-24 px-6 bg-gray-50 dark:bg-gray-800 relative overflow-hidden"
  >
    <!-- Decorative background element -->
    <div class="absolute top-0 right-0 w-1/3 h-1/3 bg-indigo-100 dark:bg-indigo-900/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
    
    <div class="max-w-6xl mx-auto relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16 animate-fadeInUp">
        <span class="text-indigo-600 dark:text-indigo-400 font-semibold text-sm uppercase tracking-wide">
          Get to know me
        </span>
        <h2 class="text-4xl md:text-5xl font-bold mt-2 text-gray-900 dark:text-white font-display">
          About Me
        </h2>
        <div class="w-20 h-1 bg-indigo-600 dark:bg-indigo-400 mx-auto mt-4"></div>
      </div>

      <div class="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
        <!-- About Image -->
        <div class="flex justify-center md:justify-start animate-fadeInUp animation-delay-200">
          <div class="relative group">
            <!-- Image container with border effect -->
            <div class="absolute inset-0 bg-indigo-600 dark:bg-indigo-500 rounded-2xl transform rotate-3 group-hover:rotate-6 transition-transform duration-300"></div>
            <div class="relative bg-white dark:bg-gray-900 p-2 rounded-2xl shadow-xl">
              <img
                src="../assets/OP.png"
                alt="Opeyemi working"
                class="w-full h-auto rounded-xl object-cover"
              />
            </div>
          </div>
        </div>

        <!-- About Text -->
        <div class="space-y-6 animate-fadeInUp animation-delay-400">
          <div class="space-y-4 text-gray-700 dark:text-gray-300">
            <p class="text-lg leading-relaxed">
              I'm a <strong class="text-gray-900 dark:text-white">fullstack software developer</strong> with a strong focus on
              building robust, scalable backend systems and intuitive frontend
              interfaces. I specialize in <strong class="text-indigo-600 dark:text-indigo-400">Laravel</strong>,
              <strong class="text-indigo-600 dark:text-indigo-400">Node.js</strong>, and <strong class="text-indigo-600 dark:text-indigo-400">Vue/React</strong>, with deep
              experience crafting RESTful APIs, managing complex data flows, and
              implementing secure authentication systems.
            </p>

            <p class="leading-relaxed">
              My work spans from building high-performance CRMs and school
              management platforms to custom business automation tools and real-time
              data processing applications. I take pride in writing clean, modular
              backend code, designing efficient database schemas, and ensuring
              system reliability in both cloud and edge environments.
            </p>

            <p class="leading-relaxed">
              I enjoy solving real-world problems through automation, custom
              tooling, and performance tuning. When I'm not building systems, I'm
              exploring new backend architectures, contributing to open-source, or
              improving developer workflows with scripts and CLI tools.
            </p>
          </div>

          <!-- Stats/Highlights -->
          <div class="grid grid-cols-3 gap-4 pt-6">
            <div class="text-center p-4 bg-white dark:bg-gray-900 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
              <div class="text-3xl font-bold text-indigo-600 dark:text-indigo-400">4+</div>
              <div class="text-sm text-gray-600 dark:text-gray-400 mt-1">Years Experience</div>
            </div>
            <div class="text-center p-4 bg-white dark:bg-gray-900 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
              <div class="text-3xl font-bold text-indigo-600 dark:text-indigo-400">10+</div>
              <div class="text-sm text-gray-600 dark:text-gray-400 mt-1">Projects Done</div>
            </div>
            <div class="text-center p-4 bg-white dark:bg-gray-900 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
              <div class="text-3xl font-bold text-indigo-600 dark:text-indigo-400">20+</div>
              <div class="text-sm text-gray-600 dark:text-gray-400 mt-1">Happy Clients</div>
            </div>
          </div>

          <!-- Download CV Button -->
          <div class="pt-4">
            <a
              href="../assets/OpeyemiDada.pdf"
              download
              class="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download CV
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
// Component logic can be added here if needed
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
</style>
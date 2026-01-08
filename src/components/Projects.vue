<template>
  <section
    class="py-24 px-6 bg-gray-50 dark:bg-gray-800 relative overflow-hidden"
    id="projects"
  >
    <!-- Decorative background element -->
    <div class="absolute top-0 right-0 w-1/3 h-1/3 bg-indigo-100 dark:bg-indigo-900/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
    
    <div class="max-w-7xl mx-auto relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16 animate-fadeInUp">
        <span class="text-indigo-600 dark:text-indigo-400 font-semibold text-sm uppercase tracking-wide">
          My Work
        </span>
        <h2 class="text-4xl md:text-5xl font-bold mt-2 text-gray-900 dark:text-white font-display">
          Featured Projects
        </h2>
        <div class="w-20 h-1 bg-indigo-600 dark:bg-indigo-400 mx-auto mt-4"></div>
        <p class="text-gray-600 dark:text-gray-400 mt-6 max-w-2xl mx-auto">
          A selection of projects showcasing my expertise in full-stack development
        </p>
      </div>

      <!-- Projects Grid -->
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div
          v-for="(project, index) in projects"
          :key="project.title"
          class="group bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-fadeInUp"
          :style="{ animationDelay: `${index * 100}ms` }"
        >
          <!-- Project Image -->
          <div class="relative overflow-hidden h-56">
            <img
              :src="project.image"
              :alt="project.title"
              class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div class="absolute inset-0 bg-indigo-600 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
          </div>

          <!-- Project Content -->
          <div class="p-6 space-y-4">
            <h3 class="text-xl font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-300">
              {{ project.title }}
            </h3>
            
            <p class="text-gray-600 dark:text-gray-400 text-sm leading-relaxed line-clamp-3">
              {{ project.description }}
            </p>

            <!-- Technologies -->
            <div class="flex flex-wrap gap-2">
              <span
                v-for="tech in project.technologies"
                :key="tech"
                class="px-3 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-xs font-medium rounded-full"
              >
                {{ tech }}
              </span>
            </div>

            <!-- View Project Link -->
            <div class="pt-2">
              <a
                :href="project.link"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-semibold transition-colors duration-200 group/link"
              >
                View Project
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="w-5 h-5 group-hover/link:translate-x-1 transition-transform duration-200"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- View All Projects Button -->
      <div class="text-center mt-16 animate-fadeInUp animation-delay-600">
        <a
          href="https://github.com/adeife16"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 px-8 py-4 bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
        >
          View All Projects on GitHub
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
          </svg>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import meta_lead_hunter from "../assets/projects/meta_lead_hunter.png";
import streat from "../assets/projects/streat.png";
import madiavo from "../assets/projects/madiavo.png";
import presc from "../assets/projects/presc.png";
import flash from "../assets/projects/flash-transfer.png";
import horace from "../assets/projects/horace.png";

const projects = [
  {
    title: "Meta Lead Hunter",
    description:
      "A lead generation and management platform for Meta Ads. Built with NextJs, Laravel and MySQL. I worked the database structure and the backend API.",
    image: meta_lead_hunter,
    link: "https://github.com/adeife16/meta-lead-hunter-backend",
    technologies: ["Next.js", "Laravel", "MySQL"],
  },
  {
    title: "Streat",
    description:
      "Streat is a transparent, intuitive, and high-quality platform for managing and sharing recipes, leveraging structured data and AI for import, analysis, and community interaction. I worked on the api integration using Nextjs. The backend was built using Python FastAPI and Postgres.",
    image: streat,
    link: "https://github.com/adeife16/streat-frontend",
    technologies: ["Next.js", "FastAPI", "PostgreSQL"],
  },
  {
    title: "Madiavo",
    description:
      "Madiavo is a full-featured customer relationship management app built with Laravel and Nextjs, supporting multi-role access, reports, leads, and more.",
    image: madiavo,
    link: "https://github.com/adeife16/madiavo-v2",
    technologies: ["Next.js", "Laravel", "MySQL"],
  },
  {
    title: "Presc",
    description:
      "Presc is a prescription management platform built with React, Nodejs and Postgres, supporting multi-role access, prescription management and clinical reports.",
    image: presc,
    link: "https://github.com/adeife16/Presc",
    technologies: ["React", "Node.js", "PostgreSQL"],
  },
  {
    title: "Flash Transfer",
    description:
      "Flash Transfer is a ctyptocurency exchange platform built with Nextjs, Nodejs and MySQL. It features crypto currency exchange, non-custodial wallet management, and user management.",
    image: flash,
    link: "https://github.com/adeife16/flash-transfer",
    technologies: ["Next.js", "Node.js", "MySQL"],
  },
  {
    title: "Horace",
    description:
      "Horace is a multi-school management platform built with Nuxt3, Nodejs and MySQL. IT supports multi-role access, school management, student management, teacher management, report generation, online exam management, and more.",
    image: horace,
    link: "https://github.com/adeife16/Horace-v2",
    technologies: ["Nuxt.js", "Node.js", "MySQL"],
  },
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

.animation-delay-600 {
  animation-delay: 0.6s;
}

/* Line clamp utility */
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
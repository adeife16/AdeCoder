<template>
  <section class="py-24 px-6 bg-white dark:bg-gray-900 relative overflow-hidden" id="skills">
    <!-- Decorative background element -->
    <div class="absolute bottom-0 left-0 w-1/3 h-1/3 bg-indigo-100 dark:bg-indigo-900/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
    
    <div class="max-w-6xl mx-auto relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16 animate-fadeInUp">
        <span class="text-indigo-600 dark:text-indigo-400 font-semibold text-sm uppercase tracking-wide">
          My Expertise
        </span>
        <h2 class="text-4xl md:text-5xl font-bold mt-2 text-gray-900 dark:text-white font-display">
          Skills & Tools
        </h2>
        <div class="w-20 h-1 bg-indigo-600 dark:bg-indigo-400 mx-auto mt-4"></div>
        <p class="text-gray-600 dark:text-gray-400 mt-6 max-w-2xl mx-auto">
          A comprehensive toolkit for building modern, scalable applications from frontend to backend
        </p>
      </div>

      <!-- Skills Categories -->
      <div class="space-y-12">
        <!-- Frontend Skills -->
        <div class="animate-fadeInUp animation-delay-200">
          <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <span class="w-2 h-2 bg-indigo-600 dark:bg-indigo-400 rounded-full"></span>
            Frontend Development
          </h3>
          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            <div
              v-for="skill in frontendSkills"
              :key="skill.name"
              class="group bg-gray-50 dark:bg-gray-800 p-6 rounded-2xl border-2 border-transparent hover:border-indigo-600 dark:hover:border-indigo-400 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <div class="flex flex-col items-center justify-center space-y-3">
                <div class="w-14 h-14 flex items-center justify-center">
                  <img :src="skill.icon" :alt="skill.name" class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300" />
                </div>
                <span class="text-sm font-semibold text-gray-700 dark:text-gray-200 text-center">
                  {{ skill.name }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Backend Skills -->
        <div class="animate-fadeInUp animation-delay-300">
          <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <span class="w-2 h-2 bg-indigo-600 dark:bg-indigo-400 rounded-full"></span>
            Backend Development
          </h3>
          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            <div
              v-for="skill in backendSkills"
              :key="skill.name"
              class="group bg-gray-50 dark:bg-gray-800 p-6 rounded-2xl border-2 border-transparent hover:border-indigo-600 dark:hover:border-indigo-400 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <div class="flex flex-col items-center justify-center space-y-3">
                <div class="w-14 h-14 flex items-center justify-center">
                  <img :src="skill.icon" :alt="skill.name" class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300" />
                </div>
                <span class="text-sm font-semibold text-gray-700 dark:text-gray-200 text-center">
                  {{ skill.name }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Database & DevOps Skills -->
        <div class="animate-fadeInUp animation-delay-400">
          <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <span class="w-2 h-2 bg-indigo-600 dark:bg-indigo-400 rounded-full"></span>
            Database & DevOps
          </h3>
          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            <div
              v-for="skill in devopsSkills"
              :key="skill.name"
              class="group bg-gray-50 dark:bg-gray-800 p-6 rounded-2xl border-2 border-transparent hover:border-indigo-600 dark:hover:border-indigo-400 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <div class="flex flex-col items-center justify-center space-y-3">
                <div class="w-14 h-14 flex items-center justify-center">
                  <img :src="skill.icon" :alt="skill.name" class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300" />
                </div>
                <span class="text-sm font-semibold text-gray-700 dark:text-gray-200 text-center">
                  {{ skill.name }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import vuejs from "../assets/icons/vuejs.svg";
import react from "../assets/icons/react.svg";
import tailwind from "../assets/icons/tailwind.svg";
import javascript from "../assets/icons/javascript.svg";
import typescript from "../assets/icons/typescript-icon.svg";
import node from "../assets/icons/nodejs-icon.svg";
import laravel from "../assets/icons/logos--laravel.svg";
import mysql from "../assets/icons/logos--mysql.svg";
import postgres from "../assets/icons/logos--postgresql.svg";
import docker from "../assets/icons/logos--docker.svg";
import git from "../assets/icons/logos--git.svg";
import linux from "../assets/icons/logos--linux-tux.svg";
import nextjs from "../assets/icons/logos--nextjs.svg";
import nuxtjs from "../assets/icons/logos--nuxt.svg";
import capacitor from "../assets/icons/logos--capacitorjs.svg";
import adonis from "../assets/icons/logos--adonisjs.svg";
import express from "../assets/icons/express.png";

const frontendSkills = [
  { name: "Vue.js", icon: vuejs },
  { name: "React", icon: react },
  { name: "Next.js", icon: nextjs },
  { name: "Nuxt.js", icon: nuxtjs },
  { name: "Tailwind CSS", icon: tailwind },
  { name: "JavaScript", icon: javascript },
  { name: "TypeScript", icon: typescript },
  { name: "Capacitor", icon: capacitor },
];

const backendSkills = [
  { name: "Node.js", icon: node },
  { name: "Laravel", icon: laravel },
  { name: "Express", icon: express },
];

const devopsSkills = [
  { name: "MySQL", icon: mysql },
  { name: "PostgreSQL", icon: postgres },
  { name: "Docker", icon: docker },
  { name: "Git", icon: git },
  { name: "Linux", icon: linux },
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

.animation-delay-300 {
  animation-delay: 0.3s;
}

.animation-delay-400 {
  animation-delay: 0.4s;
}
</style>
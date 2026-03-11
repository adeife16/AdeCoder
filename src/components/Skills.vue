<template>
  <section class="py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900 relative overflow-hidden transition-colors duration-500" id="skills" ref="sectionRef">
    <!-- Decorative background elements -->
    <div class="absolute bottom-0 left-0 w-[40rem] h-[40rem] bg-emerald-500/10 dark:bg-emerald-500/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/3 pointer-events-none"></div>
    <div class="absolute top-20 right-10 w-72 h-72 bg-primary/10 dark:bg-primary/5 rounded-full blur-[80px] pointer-events-none"></div>

    <div class="max-w-6xl mx-auto relative z-10">
      <!-- Section Header -->
      <div 
        class="text-center mb-20 transition-all duration-1000 transform"
        :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
      >
        <span class="inline-block py-1 px-3 rounded-full bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 font-semibold text-xs tracking-widest uppercase mb-4">
          Expertise
        </span>
        <h2 class="text-4xl md:text-5xl lg:text-6xl font-bold mt-2 text-slate-900 dark:text-white font-display">
          My Toolkit
        </h2>
        <p class="text-slate-600 dark:text-slate-400 mt-6 max-w-2xl mx-auto text-lg font-light">
          A curated ecosystem of modern technologies I use to architect robust from end to end.
        </p>
      </div>

      <!-- Skills Categories -->
      <div class="space-y-16">
        
        <!-- Frontend Skills -->
        <div class="transition-all duration-1000 delay-200 transform" :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'">
          <div class="flex items-center gap-4 mb-8">
            <div class="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent flex-1"></div>
            <h3 class="text-2xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-3">
              <span class="flex h-3 w-3 relative">
                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-40"></span>
                <span class="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
              </span>
              Frontend & UI
            </h3>
            <div class="h-px bg-gradient-to-r from-primary/30 via-transparent to-transparent flex-1"></div>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 lg:gap-6">
            <div
              v-for="(skill, index) in frontendSkills"
              :key="skill.name"
              class="relative group rounded-3xl bg-white dark:bg-dark-card border border-slate-100 dark:border-white/5 hover:-translate-y-2 transition-transform duration-300"
              :style="{ transitionDelay: `${index * 50}ms` }"
            >
              <div class="absolute inset-0 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-3xl opacity-0 group-hover:opacity-100 blur transition-opacity duration-300 -z-10"></div>
              <div class="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-primary/5 dark:from-primary/10 to-transparent rounded-b-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div class="relative p-6 flex flex-col items-center justify-center space-y-4">
                <div class="w-16 h-16 flex items-center justify-center filter drop-shadow-md group-hover:scale-110 transition-transform duration-300">
                  <img :src="skill.icon" :alt="skill.name" class="w-full h-full object-contain" />
                </div>
                <span class="text-sm font-semibold text-slate-700 dark:text-slate-200 text-center tracking-wide">
                  {{ skill.name }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Backend Skills -->
        <div class="transition-all duration-1000 delay-400 transform" :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'">
          <div class="flex items-center gap-4 mb-8">
            <div class="h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent flex-1"></div>
            <h3 class="text-2xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-3">
              <span class="flex h-3 w-3 relative">
                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-40"></span>
                <span class="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
              Backend & APIs
            </h3>
            <div class="h-px bg-gradient-to-r from-emerald-500/30 via-transparent to-transparent flex-1"></div>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 lg:gap-6 justify-center">
            <div
              v-for="(skill, index) in backendSkills"
              :key="skill.name"
              class="relative group rounded-3xl bg-white dark:bg-dark-card border border-slate-100 dark:border-white/5 hover:-translate-y-2 transition-transform duration-300"
              :style="{ transitionDelay: `${index * 50}ms` }"
            >
              <div class="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-3xl opacity-0 group-hover:opacity-100 blur transition-opacity duration-300 -z-10"></div>
              <div class="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-emerald-500/5 dark:from-emerald-500/10 to-transparent rounded-b-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div class="relative p-6 flex flex-col items-center justify-center space-y-4">
                <div class="w-16 h-16 flex items-center justify-center filter drop-shadow-md group-hover:scale-110 transition-transform duration-300">
                  <img :src="skill.icon" :alt="skill.name" class="w-full h-full object-contain" />
                </div>
                <span class="text-sm font-semibold text-slate-700 dark:text-slate-200 text-center tracking-wide">
                  {{ skill.name }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Database & DevOps Skills -->
        <div class="transition-all duration-1000 delay-[600ms] transform" :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'">
          <div class="flex items-center gap-4 mb-8">
            <div class="h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent flex-1"></div>
            <h3 class="text-2xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-3">
              <span class="flex h-3 w-3 relative">
                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-40"></span>
                <span class="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
              </span>
              Data & Infrastructure
            </h3>
            <div class="h-px bg-gradient-to-r from-amber-500/30 via-transparent to-transparent flex-1"></div>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 lg:gap-6 justify-center">
            <div
              v-for="(skill, index) in devopsSkills"
              :key="skill.name"
              class="relative group rounded-3xl bg-white dark:bg-dark-card border border-slate-100 dark:border-white/5 hover:-translate-y-2 transition-transform duration-300"
              :style="{ transitionDelay: `${index * 50}ms` }"
            >
              <div class="absolute inset-0 bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-3xl opacity-0 group-hover:opacity-100 blur transition-opacity duration-300 -z-10"></div>
              <div class="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-amber-500/5 dark:from-amber-500/10 to-transparent rounded-b-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div class="relative p-6 flex flex-col items-center justify-center space-y-4">
                <div class="w-16 h-16 flex items-center justify-center filter drop-shadow-md group-hover:scale-110 transition-transform duration-300">
                  <img :src="skill.icon" :alt="skill.name" class="w-full h-full object-contain" />
                </div>
                <span class="text-sm font-semibold text-slate-700 dark:text-slate-200 text-center tracking-wide">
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
import { ref } from 'vue';
import { useIntersectionObserver } from '@vueuse/core';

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
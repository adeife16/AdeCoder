<template>
  <section
    class="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-dark relative overflow-hidden transition-colors duration-500"
    id="projects"
    ref="sectionRef"
  >
    <!-- Premium Decorative Elements -->
    <div class="absolute top-0 right-0 w-[40rem] h-[40rem] bg-primary/10 dark:bg-primary/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
    <div class="absolute bottom-0 left-0 w-[30rem] h-[30rem] bg-indigo-500/10 dark:bg-indigo-500/5 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>
    
    <div class="max-w-7xl mx-auto relative z-10">
      <!-- Section Header -->
      <div 
        class="text-center mb-20 transition-all duration-1000 transform"
        :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
      >
        <h2 class="text-4xl md:text-5xl lg:text-6xl font-bold mt-2 text-slate-900 dark:text-white font-display">
         Portfolio
        </h2>
        <p class="text-slate-600 dark:text-slate-400 mt-6 max-w-2xl mx-auto text-lg font-light">
          A selection of robust applications showcasing my capability to deliver scalable full-stack solutions.
        </p>
      </div>

      <!-- Projects Grid -->
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-10">
        <div
          v-for="(project, index) in projects"
          :key="project.title"
          class="group relative glass-panel rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 transform"
          :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
          :style="{ transitionDelay: `${index * 150}ms` }"
        >
          <!-- Project Image with Parallax Hover -->
          <div class="relative overflow-hidden h-64 w-full">
            <div class="absolute inset-0 bg-slate-900/10 dark:bg-black/30 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
            <img
              :src="project.image"
              :alt="project.title"
              class="w-full h-full object-cover transform scale-[1.02] group-hover:scale-110 transition-transform duration-700 ease-out"
            />
            
            <!-- Floating overlay on hover -->
            <div class="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
          </div>

          <!-- Project Content -->
          <div class="relative p-8 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md">
            <!-- Decorative line -->
            <div class="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-slate-200 dark:via-slate-700 to-transparent"></div>
            
            <h3 class="text-2xl font-display font-bold text-slate-900 dark:text-white group-hover:text-primary dark:group-hover:text-primary-light transition-colors duration-300 mb-3">
              {{ project.title }}
            </h3>
            
            <p class="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6 line-clamp-3 font-light">
              {{ project.description }}
            </p>

            <!-- Technologies -->
            <div class="flex flex-wrap gap-2 mb-8">
              <span
                v-for="tech in project.technologies"
                :key="tech"
                class="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-semibold rounded-full border border-slate-200 dark:border-slate-700 shadow-sm"
              >
                {{ tech }}
              </span>
            </div>

            <!-- View Project Link (Bottom anchored) -->
            <div class="absolute bottom-8 left-8 right-8 mt-auto flex justify-between items-center group/link mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">

          
                <span v-if="project.source" class="block transition-transform duration-300 "><a :href="project.source" target="_blank" rel="noopener noreferrer">Source Code</a></span>
                <span v-if="project.demo" class="absolute inset-0 transition-transform duration-300 translate-y-full  text-indigo-700 dark:text-indigo-300"><a :href="project.demo" target="_blank" rel="noopener noreferrer">{{project.urlTitle}}</a></span>
            </div>
          </div>
        </div>
      </div>

      <!-- View All Projects Button -->
      <!-- <div 
        class="text-center mt-20 transition-all duration-1000 delay-[600ms] transform"
        :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'"
      >
        <div class="relative inline-flex group">
          <div class="absolute -inset-1 bg-gradient-to-r from-primary to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-60 transition duration-500 group-hover:duration-200"></div>
          <a
            href="https://github.com/adeife16"
            target="_blank"
            rel="noopener noreferrer"
            class="relative inline-flex items-center gap-3 px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold rounded-2xl hover:scale-[1.02] transition-transform duration-300"
          >
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            Explore More on GitHub
          </a>
        </div>
      </div> -->
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import { useIntersectionObserver } from '@vueuse/core';

import flash from "../assets/projects/flash-transfer.png";
import horace from "../assets/projects/horace.png";
import capitalplus from "../assets/projects/capitalplus.png"
import dexturbo from "../assets/projects/dexturbo.png"
import mentplace from "../assets/projects/mentplace.png"

const projects = [
  {
    title: "Finance ERP",
    description:
      "An ERP platform for a financial asset management firm, features include Accounting, Inventory Management, and Reporting",
    image: capitalplus,
    demo: "https://erp.capitalplusmgt.com",
    urlTitle: "View Demo",
    technologies: ["Nuxt", "Typescript", "Laravel", "PostgreSQL", "Websockets"],
    
  },
  {
    title: "MentorPlace",
    description:
      "An African-focused marketplace where clients can book vetted career professionals for a single session or begin a renewable monthly mentorship",
    image: mentplace,
    demo: "https://mentplace.com",
    urlTitle: "View Mentorplace",
    technologies: ["Nuxt", "Typescript", "Laravel", "PostgreSQL"],
  },
  {
    title: "Dexturbo",
    description:
      "DexTurbo is a Web3 finance and digital asset platform providing web3 services such as tokennization, staking, and decentralized trading.",
    image: dexturbo,
    demo: "https://dexturbo.com",
    urlTitle: "View Dexturbo",
    technologies: ["Vuejs", "Inertia", "Laravel", "PostgreSQL", "Websockets", "Web3"],
  },
  {
    title: "Flash Transfer",
    description:
      "Flash Transfer is a cryptocurrency exchange platform built with Nextjs, Nodejs and MySQL. It features crypto currency exchange, non-custodial wallet management, and user management.",
    image: flash,
    link: "https://github.com/adeife16/flash-transfer",
    technologies: ["Next.js", "Node.js", "Postgres", "Websockets", "Web3" ],
  },
  // {
  //   title: "Horace",
  //   description:
  //     "Horace is a multi-school management platform built with Nuxt3, Nodejs and MySQL. It supports multi-role access, school management, student management, teacher management, report generation, online exam management, and more.",
  //   image: horace,
  //   link: "https://github.com/adeife16/Horace-v2",
  //   technologies: ["Nuxt.js", "Node.js", "MySQL"],
  // },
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

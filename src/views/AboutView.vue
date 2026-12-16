<template>
  <div ref="pageRef" class="editorial-container editorial-section space-y-16 sm:space-y-24">
    <!-- Page Header -->
    <header class="space-y-8">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <h1 class="text-page-title text-ink m-0">
          About
        </h1>

        <a
          :href="resumeUrl"
          download="Opeyemi_Dada_Resume.pdf"
          class="meta-mono editorial-link self-start sm:self-auto"
        >
          Download Resume PDF <span aria-hidden="true">↓</span>
        </a>
      </div>

      <hr class="border-0 border-t border-line m-0" />

      <!-- Short Editorial Bio -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
        <div class="lg:col-span-4">
          <p class="meta-mono text-muted m-0">
            Lagos, Nigeria · 5+ years
          </p>
        </div>
        <div class="lg:col-span-8 space-y-5 max-w-2xl">
          <p class="text-lead text-ink m-0">
            Fullstack software engineer with over five years of experience building, supporting, and maintaining enterprise web applications across finance, fintech, CRM, marketplace, and transactional platforms.
          </p>
          <p class="text-base text-muted leading-relaxed m-0">
            Focused on relational data modeling, REST API architecture, root-cause debugging, and shipping dependable software from database schema to interface.
          </p>
        </div>
      </div>
    </header>

    <!-- Experience Timeline -->
    <section aria-labelledby="experience-heading" class="space-y-8">
      <div class="pb-4 border-b border-line flex items-baseline justify-between gap-4">
        <h2 id="experience-heading" class="text-section-heading text-ink m-0">
          Experience
        </h2>
        <span class="meta-mono text-muted">Timeline</span>
      </div>

      <ol class="list-none m-0 p-0 divide-y divide-line border-b border-line">
        <li
          v-for="entry in careerTimeline"
          :key="entry.id"
          class="reveal py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-12 items-start"
        >
          <!-- Left: Dates & Location -->
          <div class="lg:col-span-4 space-y-1">
            <p class="meta-mono text-ink m-0">{{ entry.dates }}</p>
            <p class="meta-mono text-muted m-0">{{ entry.location }}</p>
          </div>

          <!-- Right: Role, Org, Highlights, Stack -->
          <div class="lg:col-span-8 space-y-4">
            <div>
              <h3 class="font-display font-semibold text-2xl sm:text-[1.75rem] tracking-[-0.025em] leading-tight text-ink m-0">
                {{ entry.organization }}
              </h3>
              <p class="text-base text-muted mt-1 mb-0">
                {{ entry.role }}
              </p>
            </div>

            <ul class="list-none m-0 p-0 space-y-2.5">
              <li
                v-for="(point, idx) in entry.highlights"
                :key="idx"
                class="text-[0.9375rem] text-ink leading-relaxed pl-4 relative"
              >
                <span
                  class="absolute left-0 top-[0.65em] w-1.5 h-px bg-line-strong"
                  aria-hidden="true"
                ></span>
                {{ point }}
              </li>
            </ul>

            <p class="meta-mono text-muted pt-1 m-0">
              {{ entry.stack.join(' · ') }}
            </p>
          </div>
        </li>
      </ol>
    </section>

    <!-- Grouped Skills (No bars, no percentages) -->
    <section aria-labelledby="skills-heading" class="space-y-8">
      <div class="pb-4 border-b border-line flex items-baseline justify-between gap-4">
        <h2 id="skills-heading" class="text-section-heading text-ink m-0">
          Skills
        </h2>
        <span class="meta-mono text-muted">Grouped by area</span>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
        <div
          v-for="group in skillGroups"
          :key="group.area"
          class="reveal space-y-4"
        >
          <h3 class="meta-mono text-muted uppercase m-0 pb-2 border-b border-line">
            {{ group.area }}
          </h3>
          <ul class="list-none m-0 p-0 space-y-2">
            <li
              v-for="item in group.items"
              :key="item"
              class="text-[0.9375rem] text-ink leading-snug"
            >
              {{ item }}
            </li>
          </ul>
        </div>
      </div>

      <div class="pt-8 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-2 meta-mono text-muted">
        <span>Languages: English (Fluent), Yoruba (Native)</span>
        <span>Interests: AI, IoT, Robotics, Embedded Systems</span>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { careerTimeline, skillGroups } from '../data/career';
import { useReveal } from '../composables/useReveal';
import resumeUrl from '../assets/docs/Opeyemi_Dada.pdf';

const pageRef = ref(null);
useReveal(pageRef);
</script>

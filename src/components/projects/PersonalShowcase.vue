<template>
  <section ref="sectionRef" id="personal" aria-labelledby="personal-heading" class="scroll-mt-24">
    <!-- Section Intro -->
    <div class="pb-8 border-b border-line">
      <div class="flex items-baseline gap-3 mb-2">
        <h2 id="personal-heading" class="text-section-heading text-ink m-0">
          Personal
        </h2>
        <span class="meta-mono text-muted">
          {{ String(projects.length).padStart(2, '0') }}
        </span>
      </div>
      <p class="text-lead text-muted m-0 max-w-2xl">
        Independent builds, experiments, and tools built out of curiosity.
      </p>
    </div>

    <!-- Open, Visual Editorial Layout -->
    <ol class="list-none m-0 p-0 divide-y divide-line">
      <li
        v-for="(project, idx) in projects"
        :key="project.code"
        :id="`project-${project.code}`"
        class="reveal py-12 sm:py-16"
      >
        <article class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <!-- Large Visual Preview (7 cols) -->
          <div class="lg:col-span-7">
            <a
              v-if="project.demo || project.codeUrl"
              :href="project.demo || project.codeUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="group block overflow-hidden rounded border border-line bg-surface focus-visible:outline-offset-4"
              :aria-label="`Open ${project.title}`"
            >
              <img
                :src="project.image"
                :alt="project.imageAlt"
                width="1280"
                height="720"
                loading="lazy"
                decoding="async"
                class="w-full aspect-[16/10] object-cover object-top transition-transform duration-300 ease-editorial group-hover:scale-[1.015]"
              />
            </a>
            <div
              v-else
              class="overflow-hidden rounded border border-line bg-surface"
            >
              <img
                :src="project.image"
                :alt="project.imageAlt"
                width="1280"
                height="720"
                loading="lazy"
                decoding="async"
                class="w-full aspect-[16/10] object-cover object-top"
              />
            </div>
          </div>

          <!-- Narrative & Metadata (5 cols) -->
          <div class="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div class="space-y-4">
              <!-- Index + Status + Year -->
              <div class="flex flex-wrap items-center gap-x-4 gap-y-1 meta-mono text-muted">
                <span>{{ String(idx + 1).padStart(2, '0') }}</span>
                <span class="inline-flex items-center gap-1.5" :class="statusTextClass(project.status)">
                  <span
                    v-if="isLive(project.status)"
                    class="inline-block w-1.5 h-1.5 rounded-full bg-accent"
                    aria-hidden="true"
                  ></span>
                  <span>{{ project.status }}</span>
                </span>
                <span>{{ project.year }}</span>
              </div>

              <h3 class="font-display font-semibold text-3xl sm:text-4xl tracking-[-0.03em] leading-[1.05] text-ink m-0">
                {{ project.title }}
              </h3>

              <p class="text-base text-ink leading-relaxed m-0">
                {{ project.summary }}
              </p>
            </div>

            <!-- Why Built & What I Learned -->
            <dl class="space-y-4 pt-4 border-t border-line m-0">
              <div>
                <dt class="meta-mono text-muted mb-1">Why I built it</dt>
                <dd class="text-[0.9375rem] text-ink leading-relaxed m-0">
                  {{ project.whyBuilt }}
                </dd>
              </div>

              <div>
                <dt class="meta-mono text-muted mb-1">What I learned</dt>
                <dd class="text-[0.9375rem] text-muted leading-relaxed m-0">
                  {{ project.learned }}
                </dd>
              </div>
            </dl>

            <!-- Stack & Links -->
            <div class="pt-4 border-t border-line space-y-4">
              <p class="meta-mono text-muted m-0">
                {{ project.stack.join(' · ') }}
              </p>

              <div class="flex flex-wrap items-center gap-6">
                <a
                  v-if="project.demo"
                  :href="project.demo"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="meta-mono editorial-link"
                >
                  Live Demo ↗
                </a>
                <a
                  v-if="project.codeUrl"
                  :href="project.codeUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="meta-mono editorial-link"
                >
                  Source Code ↗
                </a>
                <span
                  v-if="!project.demo && !project.codeUrl"
                  class="meta-mono text-muted"
                >
                  Links pending
                </span>
              </div>
            </div>
          </div>
        </article>
      </li>
    </ol>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import { useReveal } from '../../composables/useReveal';

const sectionRef = ref(null);
useReveal(sectionRef);

defineProps({
  projects: {
    type: Array,
    required: true,
  },
});

function isLive(status) {
  return (status || '').toLowerCase() === 'live';
}

function statusTextClass(status) {
  const normalized = (status || '').toLowerCase();
  if (normalized === 'live') return 'text-ink';
  if (normalized === 'in progress') return 'text-ink';
  return 'text-muted';
}
</script>

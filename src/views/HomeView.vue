<template>
  <div class="editorial-container">
    <!-- Hero -->
    <section aria-labelledby="home-heading" class="pt-14 sm:pt-24 pb-16 sm:pb-24">
      <h1 id="home-heading" class="text-hero text-ink m-0">
        Opeyemi P. Dada<span class="text-accent" aria-hidden="true">.</span>
      </h1>

      <div class="mt-8 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
        <p class="lg:col-span-7 text-lead text-muted m-0 max-w-2xl">
          Full-stack software engineer building reliable financial, fintech, and web systems from database schema to interface.
        </p>

        <div class="lg:col-span-5 flex lg:justify-end">
          <RouterLink
            to="/contact"
            class="meta-mono text-sm editorial-link inline-flex items-center gap-2"
          >
            <span>Get in touch</span>
            <span aria-hidden="true">→</span>
          </RouterLink>
        </div>
      </div>
    </section>

    <hr class="border-0 border-t border-line m-0" />

    <!-- Featured Projects: Signature Typographic Index -->
    <section aria-labelledby="selected-heading" class="editorial-section">
      <div class="flex items-baseline justify-between gap-4 pb-6 border-b border-line">
        <h2 id="selected-heading" class="meta-mono text-muted uppercase m-0">
          Selected Projects
        </h2>
        <span class="meta-mono text-muted">
          01 — {{ String(featuredProjects.length).padStart(2, '0') }}
        </span>
      </div>

      <ol
        class="list-none m-0 p-0 divide-y divide-line border-b border-line"
        @mouseleave="clearActive"
      >
        <li
          v-for="(project, idx) in featuredProjects"
          :key="project.code"
          class="transition-opacity duration-200 ease-editorial"
          :class="rowDimClass(project.code)"
        >
          <!-- Desktop: Link with hover/focus dimming + floating preview -->
          <RouterLink
            v-if="canHover"
            :to="{ path: '/projects', query: { code: project.code } }"
            @mouseenter="onRowEnter(project, $event)"
            @mousemove="onRowMove($event)"
            @focus="onRowFocus(project, $event)"
            @blur="clearActive"
            class="group grid grid-cols-12 gap-4 sm:gap-6 items-baseline py-7 sm:py-9 no-underline text-ink"
          >
            <span class="col-span-2 sm:col-span-1 meta-mono text-muted">
              {{ String(idx + 1).padStart(2, '0') }}
            </span>

            <span
              class="col-span-10 sm:col-span-8 text-index-title transition-all duration-200 ease-editorial group-hover:translate-x-1.5"
              :class="activeCode === project.code ? 'text-accent-text' : 'text-ink'"
            >
              {{ project.title }}
            </span>

            <span class="hidden sm:block sm:col-span-3 text-right meta-mono text-muted">
              {{ project.kind === 'work' ? 'Work' : 'Personal' }} · {{ project.year }}
            </span>
          </RouterLink>

          <!-- Touch devices: Tap row to expand inline preview -->
          <div v-else>
            <button
              type="button"
              @click="toggleTouchRow(project.code)"
              :aria-expanded="touchExpandedCode === project.code"
              :aria-controls="`featured-inline-${project.code}`"
              class="w-full text-left py-6 grid grid-cols-12 gap-3 items-baseline"
            >
              <span class="col-span-2 meta-mono text-muted">
                {{ String(idx + 1).padStart(2, '0') }}
              </span>
              <span
                class="col-span-8 text-index-title transition-colors"
                :class="touchExpandedCode === project.code ? 'text-accent-text' : 'text-ink'"
              >
                {{ project.title }}
              </span>
              <span class="col-span-2 text-right meta-mono text-muted">
                {{ touchExpandedCode === project.code ? '−' : '+' }}
              </span>
            </button>

            <div
              v-show="touchExpandedCode === project.code"
              :id="`featured-inline-${project.code}`"
              class="pb-7 pt-2 space-y-4"
            >
              <img
                v-if="project.image && !project.restricted"
                :src="project.image"
                :alt="project.imageAlt"
                width="1280"
                height="720"
                loading="lazy"
                decoding="async"
                class="w-full aspect-[16/10] object-cover object-top rounded border border-line bg-surface"
              />
              <p class="text-sm text-ink leading-relaxed m-0">
                {{ project.summary }}
              </p>
              <p class="meta-mono text-muted m-0">
                {{ project.kind === 'work' ? 'Work' : 'Personal' }} · {{ project.stack.join(' · ') }}
              </p>
              <RouterLink
                :to="{ path: '/projects', query: { code: project.code } }"
                class="inline-block meta-mono editorial-link"
              >
                View project details →
              </RouterLink>
            </div>
          </div>
        </li>
      </ol>

      <!-- Bottom Action Row -->
      <div class="pt-8 flex flex-wrap items-center justify-between gap-4">
        <RouterLink
          to="/projects"
          class="meta-mono text-sm editorial-link inline-flex items-center gap-2"
        >
          <span>All projects</span>
          <span aria-hidden="true">→</span>
        </RouterLink>

        <a
          href="mailto:dadaadeife@gmail.com"
          class="meta-mono text-sm editorial-link"
        >
          dadaadeife@gmail.com <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>

    <!-- Desktop Floating Preview (Signature Detail) -->
    <Teleport to="body">
      <div
        v-if="activeProject && canHover"
        aria-hidden="true"
        class="pointer-events-none fixed z-50 w-80 rounded bg-bg border border-line-strong p-3 transition-opacity duration-150 ease-editorial"
        :style="previewStyle"
      >
        <img
          v-if="activeProject.image && !activeProject.restricted"
          :src="activeProject.image"
          :alt="activeProject.imageAlt"
          width="640"
          height="400"
          class="w-full aspect-[16/10] object-cover object-top rounded-sm bg-surface mb-2.5"
        />
        <p class="text-xs text-ink leading-snug line-clamp-2 m-0">
          {{ activeProject.summary }}
        </p>
        <p class="meta-mono text-[11px] text-muted mt-1.5 mb-0 truncate">
          {{ activeProject.stack.join(' · ') }}
        </p>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { RouterLink } from 'vue-router';
import { featuredProjects } from '../data/projects';

const canHover = ref(true);
const activeCode = ref('');
const touchExpandedCode = ref('');
const pointerPos = ref({ x: 0, y: 0 });

onMounted(() => {
  canHover.value = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches ?? false;
});

const activeProject = computed(() => {
  if (!activeCode.value) return null;
  return featuredProjects.find((p) => p.code === activeCode.value) || null;
});

const previewStyle = computed(() => {
  const cardWidth = 320;
  const cardHeight = 270;
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800;

  const x = Math.min(Math.max(16, pointerPos.value.x + 28), vw - cardWidth - 16);
  const y = Math.min(Math.max(16, pointerPos.value.y - 48), vh - cardHeight - 16);

  return {
    transform: `translate3d(${x}px, ${y}px, 0)`,
    left: '0px',
    top: '0px',
  };
});

function onRowEnter(project, event) {
  activeCode.value = project.code;
  pointerPos.value = { x: event.clientX, y: event.clientY };
}

function onRowMove(event) {
  if (!activeCode.value) return;
  pointerPos.value = { x: event.clientX, y: event.clientY };
}

function onRowFocus(project, event) {
  const rect = event.currentTarget.getBoundingClientRect();
  activeCode.value = project.code;
  pointerPos.value = {
    x: Math.min(rect.right - 350, window.innerWidth - 350),
    y: rect.top + rect.height / 2,
  };
}

function clearActive() {
  activeCode.value = '';
}

function rowDimClass(code) {
  if (!canHover.value || !activeCode.value) return 'opacity-100';
  return activeCode.value === code ? 'opacity-100' : 'opacity-25';
}

function toggleTouchRow(code) {
  touchExpandedCode.value = touchExpandedCode.value === code ? '' : code;
}
</script>

<template>
  <div class="editorial-container editorial-section space-y-16 sm:space-y-24">
    <!-- Page Header -->
    <header class="space-y-8">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
        <div class="lg:col-span-7 space-y-3">
          <h1 class="text-page-title text-ink m-0">
            Projects
          </h1>
          <p class="text-lead text-muted m-0 max-w-xl">
            Client and production engineering work separated from independent personal builds.
          </p>
        </div>

        <!-- View Filter + Anchor Jump -->
        <div class="lg:col-span-5 flex flex-col lg:items-end gap-3">
          <div
            role="group"
            aria-label="Filter projects by type"
            class="inline-flex items-center gap-6"
          >
            <button
              v-for="tab in filterTabs"
              :key="tab.value"
              type="button"
              :aria-pressed="activeFilter === tab.value"
              @click="activeFilter = tab.value"
              class="relative py-1 meta-mono transition-colors duration-200 ease-editorial"
              :class="
                activeFilter === tab.value
                  ? 'text-ink font-medium'
                  : 'text-muted hover:text-accent-text'
              "
            >
              {{ tab.label }}
              <span
                v-if="activeFilter === tab.value"
                class="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-accent"
                aria-hidden="true"
              ></span>
            </button>
          </div>

          <div
            v-if="activeFilter === 'all'"
            class="flex items-center gap-4 meta-mono text-muted"
          >
            <a href="#work" class="editorial-link">Work ↓</a>
            <span aria-hidden="true">·</span>
            <a href="#personal" class="editorial-link">Personal ↓</a>
          </div>
        </div>
      </div>

      <hr class="border-0 border-t border-line m-0" />
    </header>

    <!-- Section 1: Work (Tight, Formal, Date-Ordered Index) -->
    <WorkIndex
      v-if="activeFilter === 'all' || activeFilter === 'work'"
      :projects="workProjects"
      :initial-expanded-code="requestedCode"
    />

    <!-- Section 2: Personal (Open, Relaxed, Visual Showcase) -->
    <PersonalShowcase
      v-if="activeFilter === 'all' || activeFilter === 'personal'"
      :projects="personalProjects"
    />
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { workProjects, personalProjects } from '../data/projects';
import WorkIndex from '../components/projects/WorkIndex.vue';
import PersonalShowcase from '../components/projects/PersonalShowcase.vue';

const route = useRoute();
const activeFilter = ref('all');

const filterTabs = [
  { value: 'all', label: `All (${workProjects.length + personalProjects.length})` },
  { value: 'work', label: `Work (${workProjects.length})` },
  { value: 'personal', label: `Personal (${personalProjects.length})` },
];

const requestedCode = computed(() => {
  const code = route.query.code;
  return typeof code === 'string' ? code : '';
});

async function scrollToRequestedProject() {
  if (!requestedCode.value) return;
  activeFilter.value = 'all';
  await nextTick();
  const el = document.getElementById(`project-${requestedCode.value}`);
  if (el) {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
  }
}

onMounted(scrollToRequestedProject);
watch(requestedCode, scrollToRequestedProject);
</script>

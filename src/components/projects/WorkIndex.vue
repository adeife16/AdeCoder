<template>
  <section id="work" aria-labelledby="work-heading" class="scroll-mt-24">
    <!-- Section Intro -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end pb-6 border-b border-line">
      <div class="lg:col-span-8">
        <div class="flex items-baseline gap-3 mb-2">
          <h2 id="work-heading" class="text-section-heading text-ink m-0">
            Work
          </h2>
          <span class="meta-mono text-muted">
            {{ String(projects.length).padStart(2, '0') }}
          </span>
        </div>
        <p class="text-lead text-muted m-0 max-w-2xl">
          Production systems and client engagements, ordered by date.
        </p>
      </div>

      <div class="lg:col-span-4 flex lg:justify-end">
        <button
          type="button"
          @click="toggleAll"
          class="meta-mono editorial-link"
        >
          {{ allExpanded ? 'Collapse all' : 'Expand all' }}
        </button>
      </div>
    </div>

    <!-- Desktop Column Header (subtle, quiet) -->
    <div
      class="hidden lg:grid lg:grid-cols-12 gap-6 py-3 border-b border-line meta-mono text-muted"
      aria-hidden="true"
    >
      <div class="col-span-1">Year</div>
      <div class="col-span-4">Project</div>
      <div class="col-span-2">Company</div>
      <div class="col-span-2">Role</div>
      <div class="col-span-2">Stack</div>
      <div class="col-span-1 text-right">Details</div>
    </div>

    <!-- Compact Index Rows -->
    <ol
      class="list-none m-0 p-0 divide-y divide-line border-b border-line"
      @mouseleave="clearPreview"
    >
      <li
        v-for="project in projects"
        :key="project.code"
        :id="`project-${project.code}`"
        class="transition-opacity duration-200 ease-editorial"
        :class="rowDimClass(project.code)"
      >
        <button
          type="button"
          @click="toggleRow(project.code)"
          @mouseenter="onRowMouseEnter(project, $event)"
          @mousemove="onRowMouseMove($event)"
          @focus="onRowFocus(project, $event)"
          @blur="clearPreview"
          :aria-expanded="isExpanded(project.code)"
          :aria-controls="`work-details-${project.code}`"
          class="group w-full text-left py-5 sm:py-6 focus-visible:outline-offset-2 transition-colors duration-200 ease-editorial"
        >
          <!-- Desktop 12-col Compact Row -->
          <div class="hidden lg:grid lg:grid-cols-12 gap-6 items-baseline">
            <div class="col-span-1 meta-mono text-muted">
              {{ project.year }}
            </div>

            <div class="col-span-4 pr-2">
              <span
                class="inline-block font-display font-medium text-[1.375rem] xl:text-[1.625rem] tracking-[-0.025em] leading-tight transition-all duration-200 ease-editorial group-hover:translate-x-1"
                :class="
                  activePreviewCode === project.code || isExpanded(project.code)
                    ? 'text-accent-text'
                    : 'text-ink'
                "
              >
                {{ project.title }}
              </span>
              <span
                v-if="project.restricted"
                class="block meta-mono text-muted mt-1"
              >
                Details restricted
              </span>
            </div>

            <div class="col-span-2 text-sm text-ink leading-snug">
              {{ project.company }}
            </div>

            <div class="col-span-2 text-sm text-muted leading-snug">
              {{ project.role }}
            </div>

            <div class="col-span-2 meta-mono text-muted leading-relaxed">
              {{ project.stack.slice(0, 3).join(', ') }}<span v-if="project.stack.length > 3"> +{{ project.stack.length - 3 }}</span>
            </div>

            <div class="col-span-1 text-right meta-mono text-muted group-hover:text-accent-text transition-colors">
              {{ isExpanded(project.code) ? '−' : '+' }}
            </div>
          </div>

          <!-- Mobile / Tablet Stacked Row -->
          <div class="lg:hidden space-y-2">
            <div class="flex items-baseline justify-between gap-4">
              <span class="meta-mono text-muted">{{ project.year }}</span>
              <span class="meta-mono text-muted">
                {{ isExpanded(project.code) ? 'Close −' : 'Details +' }}
              </span>
            </div>

            <div
              class="font-display font-medium text-2xl tracking-[-0.025em] leading-tight transition-colors"
              :class="isExpanded(project.code) ? 'text-accent-text' : 'text-ink'"
            >
              {{ project.title }}
            </div>

            <div class="text-sm text-muted">
              {{ project.company }} · {{ project.role }}
              <span v-if="project.restricted" class="meta-mono text-accent-text ml-2">
                · Details restricted
              </span>
            </div>

            <div class="meta-mono text-muted pt-0.5">
              {{ project.stack.join(' · ') }}
            </div>
          </div>
        </button>

        <!-- Expanded Inline Detail Panel -->
        <div
          v-show="isExpanded(project.code)"
          :id="`work-details-${project.code}`"
          class="pt-5 pb-8 border-t border-line"
        >
          <!-- Confidential / Restricted Notice -->
          <div
            v-if="project.restricted"
            role="note"
            class="mb-6 pl-4 border-l-2 border-accent max-w-2xl"
          >
            <p class="meta-mono text-accent-text mb-1 mt-0">Details restricted</p>
            <p class="text-sm text-muted m-0">
              {{
                project.restrictedNote ||
                'Client confidentiality applies to this engagement. Architecture specifics, internal metrics, and external links are withheld.'
              }}
            </p>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <!-- Left 8 cols: Problem, Contribution, Constraints, Outcome -->
            <dl class="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 m-0">
              <div>
                <dt class="meta-mono text-muted mb-1.5">Problem</dt>
                <dd class="text-[0.9375rem] text-ink leading-relaxed m-0">
                  {{ project.problem }}
                </dd>
              </div>

              <div>
                <dt class="meta-mono text-muted mb-1.5">Contribution</dt>
                <dd class="text-[0.9375rem] text-ink leading-relaxed m-0">
                  {{ project.contribution }}
                </dd>
              </div>

              <div>
                <dt class="meta-mono text-muted mb-1.5">Constraints</dt>
                <dd class="text-[0.9375rem] text-ink leading-relaxed m-0">
                  {{ project.constraints }}
                </dd>
              </div>

              <div>
                <dt class="meta-mono text-muted mb-1.5">Outcome</dt>
                <dd class="text-[0.9375rem] text-ink leading-relaxed m-0">
                  {{ project.outcome }}
                </dd>
              </div>
            </dl>

            <!-- Right 4 cols: Compact Visual + Full Stack + Links -->
            <div class="lg:col-span-4 space-y-4">
              <figure v-if="project.image && !project.restricted" class="m-0">
                <img
                  :src="project.image"
                  :alt="project.imageAlt"
                  width="1280"
                  height="720"
                  loading="lazy"
                  decoding="async"
                  class="w-full aspect-[16/10] object-cover object-top rounded border border-line bg-surface"
                />
              </figure>

              <div>
                <p class="meta-mono text-muted mb-1 mt-0">Timeline &amp; Stack</p>
                <p class="meta-mono text-ink m-0 leading-relaxed">
                  {{ project.dates }} · {{ project.stack.join(', ') }}
                </p>
              </div>

              <div
                v-if="!project.restricted && (project.demo || project.codeUrl)"
                class="flex flex-wrap items-center gap-5 pt-1"
              >
                <a
                  v-if="project.demo"
                  :href="project.demo"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="meta-mono editorial-link"
                >
                  {{ project.demoLabel || 'Live Demo' }} ↗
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
              </div>
            </div>
          </div>
        </div>
      </li>
    </ol>

    <!-- Desktop Floating Preview (Signature Detail) -->
    <Teleport to="body">
      <div
        v-if="activePreviewProject && canHover"
        aria-hidden="true"
        class="pointer-events-none fixed z-50 w-72 rounded bg-bg border border-line-strong p-2.5 transition-opacity duration-150 ease-editorial"
        :style="previewStyle"
      >
        <img
          v-if="activePreviewProject.image && !activePreviewProject.restricted"
          :src="activePreviewProject.image"
          :alt="activePreviewProject.imageAlt"
          width="640"
          height="400"
          class="w-full aspect-[16/10] object-cover object-top rounded-sm bg-surface mb-2"
        />
        <p class="text-xs text-ink leading-snug line-clamp-2 m-0">
          {{
            activePreviewProject.restricted
              ? 'Details restricted under client confidentiality.'
              : activePreviewProject.summary
          }}
        </p>
        <p class="meta-mono text-[11px] text-muted mt-1.5 mb-0 truncate">
          {{ activePreviewProject.stack.join(' · ') }}
        </p>
      </div>
    </Teleport>
  </section>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue';

const props = defineProps({
  projects: {
    type: Array,
    required: true,
  },
  initialExpandedCode: {
    type: String,
    default: '',
  },
});

const expandedCodes = ref(
  props.initialExpandedCode ? [props.initialExpandedCode] : []
);

watch(
  () => props.initialExpandedCode,
  (code) => {
    if (code && !expandedCodes.value.includes(code)) {
      expandedCodes.value = [...expandedCodes.value, code];
    }
  }
);

const canHover = ref(false);
onMounted(() => {
  canHover.value = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches ?? false;
});

const activePreviewCode = ref('');
const previewPos = ref({ x: 0, y: 0 });

const activePreviewProject = computed(() => {
  if (!activePreviewCode.value) return null;
  if (isExpanded(activePreviewCode.value)) return null;
  return props.projects.find((p) => p.code === activePreviewCode.value) || null;
});

const previewStyle = computed(() => {
  const cardWidth = 288;
  const cardHeight = 250;
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800;

  const x = Math.min(Math.max(16, previewPos.value.x + 24), vw - cardWidth - 16);
  const y = Math.min(Math.max(16, previewPos.value.y - 40), vh - cardHeight - 16);

  return {
    transform: `translate3d(${x}px, ${y}px, 0)`,
    left: '0px',
    top: '0px',
  };
});

function onRowMouseEnter(project, event) {
  if (!canHover.value || isExpanded(project.code)) return;
  activePreviewCode.value = project.code;
  previewPos.value = { x: event.clientX, y: event.clientY };
}

function onRowMouseMove(event) {
  if (!canHover.value || !activePreviewCode.value) return;
  previewPos.value = { x: event.clientX, y: event.clientY };
}

function onRowFocus(project, event) {
  if (!canHover.value || isExpanded(project.code)) return;
  const rect = event.currentTarget.getBoundingClientRect();
  activePreviewCode.value = project.code;
  previewPos.value = {
    x: Math.min(rect.right - 320, window.innerWidth - 320),
    y: rect.top + rect.height / 2,
  };
}

function clearPreview() {
  activePreviewCode.value = '';
}

function rowDimClass(code) {
  if (!activePreviewProject.value) return 'opacity-100';
  return activePreviewCode.value === code ? 'opacity-100' : 'opacity-30';
}

const allExpanded = computed(
  () => props.projects.length > 0 && expandedCodes.value.length === props.projects.length
);

function isExpanded(code) {
  return expandedCodes.value.includes(code);
}

function toggleRow(code) {
  if (isExpanded(code)) {
    expandedCodes.value = expandedCodes.value.filter((c) => c !== code);
  } else {
    expandedCodes.value = [...expandedCodes.value, code];
    if (activePreviewCode.value === code) {
      activePreviewCode.value = '';
    }
  }
}

function toggleAll() {
  activePreviewCode.value = '';
  if (allExpanded.value) {
    expandedCodes.value = [];
  } else {
    expandedCodes.value = props.projects.map((p) => p.code);
  }
}
</script>

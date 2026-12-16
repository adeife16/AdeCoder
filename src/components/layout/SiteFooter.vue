<template>
  <footer class="mt-auto border-t border-line">
    <div class="editorial-container py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <p class="meta-mono text-muted m-0">
        © {{ currentYear }} Opeyemi P. Dada · Lagos, NG
      </p>

      <nav aria-label="External links" class="flex flex-wrap items-center gap-x-6 gap-y-2">
        <a
          v-for="item in externalLinks"
          :key="item.label"
          :href="item.href"
          :target="item.external ? '_blank' : undefined"
          :rel="item.external ? 'noopener noreferrer' : undefined"
          class="meta-mono editorial-link"
        >
          {{ item.label }}<span v-if="item.external" aria-hidden="true"> ↗</span>
        </a>

        <a
          :href="resumeUrl"
          download="Opeyemi_Dada_Resume.pdf"
          class="meta-mono editorial-link"
        >
          Resume <span aria-hidden="true">↓</span>
        </a>
      </nav>
    </div>
  </footer>
</template>

<script setup>
import resumeUrl from '../../assets/docs/Opeyemi_Dada.pdf';

const currentYear = new Date().getFullYear();

const externalLinks = [
  { label: 'GitHub', href: 'https://github.com/adeife16', external: true },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/opeyemi-dada-b52b46155/', external: true },
  { label: 'X', href: 'https://twitter.com/adecoder', external: true },
  { label: 'Email', href: 'mailto:dadaadeife@gmail.com', external: false },
];
</script>

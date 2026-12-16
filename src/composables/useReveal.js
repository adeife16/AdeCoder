import { onMounted, onUnmounted } from 'vue';

/**
 * Adds `.is-visible` to elements with `.reveal` inside `rootRef` as they enter the viewport.
 * Immediately reveals everything when `prefers-reduced-motion: reduce` is active.
 */
export function useReveal(rootRef) {
  let observer = null;

  onMounted(() => {
    const root = rootRef?.value || document;
    const targets = Array.from(root.querySelectorAll('.reveal'));
    if (!targets.length) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
  });

  onUnmounted(() => {
    observer?.disconnect();
    observer = null;
  });
}

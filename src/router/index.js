import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';

export const navLinks = [
  { path: '/', name: 'home', label: 'Home' },
  { path: '/projects', name: 'projects', label: 'Projects' },
  { path: '/about', name: 'about', label: 'About' },
  { path: '/contact', name: 'contact', label: 'Contact' },
];

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { title: 'Opeyemi P. Dada — Software Engineer' },
  },
  {
    path: '/projects',
    name: 'projects',
    component: () => import('../views/ProjectsView.vue'),
    meta: { title: 'Projects — Opeyemi P. Dada' },
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('../views/AboutView.vue'),
    meta: { title: 'About — Opeyemi P. Dada' },
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('../views/ContactView.vue'),
    meta: { title: 'Contact — Opeyemi P. Dada' },
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const behavior = prefersReduced ? 'auto' : 'smooth';

    if (savedPosition) {
      return savedPosition;
    }
    if (to.hash) {
      return { el: to.hash, behavior, top: 88 };
    }
    return { top: 0, behavior };
  },
});

router.afterEach((to) => {
  if (typeof document !== 'undefined' && to.meta?.title) {
    document.title = to.meta.title;
  }
});

export default router;

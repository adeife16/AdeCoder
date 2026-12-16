import { ref } from 'vue';

const STORAGE_KEY = 'portfolio-theme';
const isDark = ref(false);
let initialized = false;

function applyTheme(dark) {
  isDark.value = dark;
  if (typeof document !== 'undefined') {
    document.documentElement.classList.toggle('dark', dark);
  }
}

function getSavedPreference() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'dark' || saved === 'light' ? saved : null;
  } catch {
    return null;
  }
}

export function useTheme() {
  if (!initialized && typeof window !== 'undefined') {
    initialized = true;
    const saved = getSavedPreference();
    const mediaQuery = window.matchMedia?.('(prefers-color-scheme: dark)');

    if (saved) {
      applyTheme(saved === 'dark');
    } else {
      applyTheme(mediaQuery?.matches ?? false);
    }

    // Respect live OS preference changes when user hasn't manually overridden
    mediaQuery?.addEventListener?.('change', (event) => {
      if (!getSavedPreference()) {
        applyTheme(event.matches);
      }
    });
  }

  function toggleTheme() {
    const next = !isDark.value;
    applyTheme(next);
    try {
      localStorage.setItem(STORAGE_KEY, next ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }

  return {
    isDark,
    toggleTheme,
  };
}

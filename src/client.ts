import { COPY, LANG_STORAGE_KEY } from './i18n.ts';
import type { CopyKey, Lang } from './types.ts';

function isLang(value: string | null): value is Lang {
  return value === 'en' || value === 'es';
}

function detectInitialLang(): Lang {
  const queryLang = new URLSearchParams(window.location.search).get('lang');
  if (isLang(queryLang)) return queryLang;

  try {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (isLang(stored)) return stored;
  } catch {
    // Ignore storage access failures in restricted browsing contexts.
  }

  const navLang = (window.navigator.language || '').toLowerCase();
  return navLang.startsWith('es') ? 'es' : 'en';
}

function applyLang(lang: Lang): void {
  const dict = COPY[lang];
  document.documentElement.lang = lang;
  document.title = dict.title;

  const desc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  if (desc) desc.content = dict.description;

  for (const el of document.querySelectorAll<HTMLElement>('[data-i]')) {
    const key = el.dataset.i as CopyKey | undefined;
    if (key && key in dict) {
      el.textContent = dict[key];
    }
  }

  const code = document.getElementById('lang-code');
  if (code) code.textContent = lang.toUpperCase();

  const btn = document.getElementById('lang-btn');
  if (btn) btn.setAttribute('aria-label', dict.langLabel);
}

let currentLang = detectInitialLang();
if (currentLang !== 'en') {
  applyLang(currentLang);
}

const langBtn = document.getElementById('lang-btn');
if (langBtn) {
  langBtn.addEventListener('click', (event) => {
    const next: Lang = currentLang === 'en' ? 'es' : 'en';
    currentLang = next;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // Ignore storage access failures in restricted browsing contexts.
    }
    applyLang(next);
    if (event.detail > 0) {
      langBtn.blur();
    }
  });
}

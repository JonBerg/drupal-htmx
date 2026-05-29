const storageKey = 'base-color-scheme';

function getStoredScheme() {
  return window.localStorage.getItem(storageKey);
}

function getPreferredScheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyScheme(scheme) {
  document.documentElement.dataset.colorScheme = scheme;
}

function syncToggle(toggle, scheme) {
  toggle.setAttribute('aria-pressed', scheme === 'dark' ? 'true' : 'false');
}

document.addEventListener('DOMContentLoaded', () => {
  const toggles = document.querySelectorAll('[data-color-scheme-toggle]');
  const scheme = getStoredScheme() || getPreferredScheme();

  applyScheme(scheme);

  toggles.forEach((toggle) => {
    syncToggle(toggle, scheme);

    toggle.addEventListener('click', () => {
      const nextScheme = document.documentElement.dataset.colorScheme === 'dark' ? 'light' : 'dark';

      window.localStorage.setItem(storageKey, nextScheme);
      applyScheme(nextScheme);
      syncToggle(toggle, nextScheme);
    });
  });
});

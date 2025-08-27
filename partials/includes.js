// includes.js
//
// Simple client‑side include loader for static HTML sites.
// When the DOM is ready this script fetches the header and
// footer partials from the `partials/` folder and injects
// them into elements marked with `data-include="header"` and
// `data-include="footer"` respectively. Using this helper
// allows you to maintain a single source of truth for your
// navigation and footer across all pages without requiring a
// build step.

(function () {
  async function inject(selector, file) {
    const host = document.querySelector(selector);
    if (!host) return;
    try {
      const res = await fetch(file, { cache: 'no-cache' });
      if (res.ok) {
        const text = await res.text();
        host.innerHTML = text;
      } else {
        console.error('Failed to load include', file);
      }
    } catch (err) {
      console.error('Error loading include', file, err);
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    inject('[data-include="header"]', '/partials/header.html');
    inject('[data-include="footer"]', '/partials/footer.html');
  });
})();

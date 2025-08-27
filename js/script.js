// Mobile navigation + submenu accessibility
(function () {
  const nav = document.getElementById('site-nav');
  const navToggle = document.getElementById('nav-toggle');
  const overlay = document.getElementById('nav-overlay');
  const yearEl = document.getElementById('year');

  // Current year in footer
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Helpers
  const openNav = () => {
    nav.classList.add('open');
    overlay.hidden = false;
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Close menu');
    document.body.style.overflow = 'hidden';
  };
  const closeNav = () => {
    nav.classList.remove('open');
    overlay.hidden = true;
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open menu');
    document.body.style.overflow = '';
    // Close any open submenus
    document.querySelectorAll('.submenu.open').forEach(el => el.classList.remove('open'));
    document.querySelectorAll('.submenu-toggle[aria-expanded="true"]').forEach(btn => btn.setAttribute('aria-expanded','false'));
  };
  const toggleNav = () => (nav.classList.contains('open') ? closeNav() : openNav());

  // Toggle mobile nav
  navToggle?.addEventListener('click', toggleNav);
  overlay?.addEventListener('click', closeNav);

  // Close on ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) closeNav();
  });

  // Submenu toggles (work for both desktop focus and mobile tap)
  const submenuToggles = document.querySelectorAll('.submenu-toggle');
  submenuToggles.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const parent = e.currentTarget.closest('.has-submenu');
      const menu = parent.querySelector('.submenu');

      // If mobile (off-canvas) we toggle; on desktop this remains hover-based
      const isMobile = window.matchMedia('(max-width: 900px)').matches;

      if (isMobile) {
        const isOpen = menu.classList.contains('open');
        // Close other open submenus
        parent.closest('.root')?.querySelectorAll('.submenu.open').forEach(el => el.classList.remove('open'));
        parent.closest('.root')?.querySelectorAll('.submenu-toggle[aria-expanded="true"]').forEach(b => b.setAttribute('aria-expanded','false'));

        menu.classList.toggle('open', !isOpen);
        btn.setAttribute('aria-expanded', String(!isOpen));
      }
    });

    // Keyboard accessibility for desktop
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        const menu = e.currentTarget.closest('.has-submenu').querySelector('.submenu');
        const firstLink = menu?.querySelector('a');
        firstLink?.focus();
      }
    });
  });

  // Close nav when a link is clicked (mobile)
  nav.addEventListener('click', (e) => {
    const target = e.target;
    if (target.tagName === 'A' && nav.classList.contains('open')) {
      closeNav();
    }
  });

  // Improve focus outline only via keyboard
  function handleFirstTab(e) {
    if (e.key === 'Tab') {
      document.body.classList.add('user-is-tabbing');
      window.removeEventListener('keydown', handleFirstTab);
    }
  }
  window.addEventListener('keydown', handleFirstTab);
})();

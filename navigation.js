(() => {
  // Keep mobile menu visibility and keyboard access in sync
  const hamburgerMenu = document.getElementById('hamburgerMenu');
  const siteNav = document.getElementById('siteNav');

  if (hamburgerMenu && siteNav) {
    const mobileMenu = window.matchMedia('(max-width: 768px)');

    function setMenuOpen(open) {
      const expanded = mobileMenu.matches && open;
      if (mobileMenu.matches && !expanded && siteNav.contains(document.activeElement)) {
        hamburgerMenu.focus();
      }
      hamburgerMenu.classList.toggle('active', expanded);
      siteNav.classList.toggle('active', expanded);
      hamburgerMenu.setAttribute('aria-expanded', String(expanded));
      siteNav.inert = mobileMenu.matches && !expanded;
    }

    setMenuOpen(false);
    hamburgerMenu.addEventListener('click', () => {
      setMenuOpen(!siteNav.classList.contains('active'));
    });

    siteNav.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && mobileMenu.matches && siteNav.classList.contains('active')) {
        setMenuOpen(false);
        hamburgerMenu.focus();
      }
    });

    mobileMenu.addEventListener('change', () => setMenuOpen(false));
  }
})();

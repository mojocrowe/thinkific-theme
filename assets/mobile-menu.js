const mojoEnhanceMobileMenu = () => {
  const header = document.querySelector('.header');
  const toggle = header?.querySelector('.header__mobile-button');
  if (!toggle) return;

  const mobile = window.matchMedia('(max-width: 767px)');
  const previousInert = new Map();
  const isOpen = () => mobile.matches && header.dataset.menu === 'open';
  const syncInert = () => mojoSyncMobileMenuInert(isOpen(), previousInert);

  new MutationObserver(syncInert).observe(header, { attributes: true, attributeFilter: ['data-menu'] });
  mobile.addEventListener('change', syncInert);
  document.addEventListener('keydown', (event) => {
    if (isOpen()) mojoHandleMobileMenuKeydown(event, header, toggle);
  });
};

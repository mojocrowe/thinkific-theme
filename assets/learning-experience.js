/** Initialize the theme and refresh enhancements when Kapow updates the page. */
(function () {
  'use strict';

  const main = document.getElementById('main-content');
  if (!main) return;

  mojoAddMobileAccountNavigation();
  mojoEnhanceMobileMenu();
  document.addEventListener('click', mojoTogglePasswordVisibility);

  const refreshLearning = () => {
    if (/^\/enrollments\/?$/.test(window.location.pathname)) {
      main.querySelectorAll('.kapow-spa .resource-card').forEach(mojoAddProgramAction);
    }

    const pathway = main.querySelector('.kapow-spt');
    mojoAmendCourseTitles(pathway);
    if (!pathway) return;

    pathway.querySelectorAll('.color-banner-subheading').forEach(mojoRemoveProgramBadge);
    mojoLabelPathwayModules(pathway);
  };

  refreshLearning();

  let scheduled = false;
  const observer = new MutationObserver(() => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      refreshLearning();
    });
  });

  const options = { childList: true, subtree: true, characterData: true };
  observer.observe(main, options);
  observer.observe(document.head, options);
})();

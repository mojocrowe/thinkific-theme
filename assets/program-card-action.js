const mojoAddProgramAction = (card) => {
  const titleLink = card.querySelector('.card-heading a[href]');
  const content = card.querySelector('.kapow-card-content .wrapper, .kapow-card-content');
  if (!titleLink || !content) return;

  const href = mojoGetProgramHref(titleLink);
  if (!href) return;

  const label = `View program: ${titleLink.textContent.trim()}`;
  card.querySelectorAll('.img a').forEach((link) => mojoSetAttribute(link, 'aria-label', label));

  let action = content.querySelector('.mojo-program-action');
  if (!action) {
    action = document.createElement('a');
    action.className = 'button button-secondary mojo-program-action';
    action.textContent = 'View program';
    content.appendChild(action);
  }

  mojoSetAttribute(action, 'href', href);
  mojoSetAttribute(action, 'aria-label', label);
  if (titleLink.target) mojoSetAttribute(action, 'target', titleLink.target);
};

const mojoLabelModuleLink = (link, moduleNumber, title) => {
  const hasImage = Boolean(link.querySelector('img'));
  const label = `${hasImage ? 'Open' : 'View'} module ${moduleNumber}`;
  mojoSetAttribute(link, 'aria-label', `${label}: ${title}`);

  if (hasImage || (link.dataset.mojoModuleLabel === label && link.textContent.startsWith(label))) return;

  // Preserve the plugin's original link and its completion or lock state.
  const icon = document.createElement('i');
  icon.className = 'fa-solid fa-arrow-right';
  icon.setAttribute('aria-hidden', 'true');
  link.replaceChildren(`${label} `, icon);
  link.dataset.mojoModuleLabel = label;
};

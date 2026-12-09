const mojoRemoveProgramBadge = (badge) => {
  const wrapper = badge.parentElement;

  // Removing the badge-only row child also removes its spacing.
  if (wrapper?.parentElement?.matches('.row') && wrapper.children.length === 1) {
    wrapper.remove();
  } else {
    badge.remove();
  }
};

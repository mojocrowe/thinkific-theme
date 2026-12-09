const mojoHandleMobileMenuKeydown = (event, header, toggle) => {
  if (event.key === 'Escape') {
    event.preventDefault();
    toggle.click();
    toggle.focus();
    return;
  }

  if (event.key !== 'Tab') return;

  const controls = Array.from(header.querySelectorAll('a[href], button:not([disabled])')).filter((element) => (
    element.getClientRects().length &&
    getComputedStyle(element).visibility !== 'hidden' &&
    !element.closest('#skip-link')
  ));
  const first = controls[0];
  const last = controls[controls.length - 1];
  const from = event.shiftKey ? first : last;
  const to = event.shiftKey ? last : first;

  if (document.activeElement === from) {
    event.preventDefault();
    to.focus();
  }
};

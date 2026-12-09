const mojoGetProgramHref = (link) => {
  try {
    const url = new URL(link.getAttribute('href'), window.location.href);
    return ['https:', 'http:'].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
};

/** Remove internal markers from program and course titles. */
const mojoAmendCourseTitles = (pathway) => {
  if (!pathway && !window.location.pathname.includes('/bundles/')) return;

  const markers = /\s*\((?:B2C|HBS)\)/g;
  const pageTitle = document.title;
  const amendedPageTitle = pageTitle.replace(markers, '');
  if (amendedPageTitle !== pageTitle) document.title = amendedPageTitle;

  if (!pathway) return;
  pathway.querySelectorAll('h4').forEach((heading) => {
    const title = heading.textContent;
    const amended = title.replace(markers, '');
    if (amended !== title) heading.textContent = amended.trim();
  });
};

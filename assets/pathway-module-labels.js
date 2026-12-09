const mojoLabelPathwayModules = (pathway) => {
  let moduleNumber = 0;
  pathway.querySelectorAll('[data-id]').forEach((item) => {
    const heading = item.querySelector('h4');
    if (!heading) return;

    moduleNumber += 1;
    const title = heading.textContent.trim();
    item.querySelectorAll('a[href*="/courses/take/"]').forEach((link) => {
      mojoLabelModuleLink(link, moduleNumber, title);
    });
  });
};

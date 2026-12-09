/**
 * Remove text from course titles
 */
(function () {
  const TEXT_TO_REMOVE = ["(B2C)", "(HBS)"];

  if (!window.location.pathname.includes("/bundles/")) {
    return;
  }

  TEXT_TO_REMOVE.forEach((text) => {
    document.title = document.title.replace(` ${text}`, "");
  });

  const allCourseTitles = document.querySelectorAll(".kapow-spt h4");

  allCourseTitles.forEach((title) => {
    TEXT_TO_REMOVE.forEach((text) => {
      title.textContent = title.textContent.replace(` ${text}`, "");
    });
  });
})();

const mojoSyncMobileMenuInert = (isOpen, previousInert) => {
  if (isOpen) {
    document.querySelectorAll('main, .my-account, .footer').forEach((element) => {
      if (!previousInert.has(element)) previousInert.set(element, element.inert);
      element.inert = true;
    });
    return;
  }

  previousInert.forEach((value, element) => { element.inert = value; });
  previousInert.clear();
};

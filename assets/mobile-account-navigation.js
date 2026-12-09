const mojoAddMobileAccountNavigation = () => {
  const nav = document.querySelector('.my-account__menu');
  if (!nav || document.querySelector('.mojo-mobile-account-nav')) return;

  const links = nav.querySelectorAll('a[href]');
  if (!links.length) return;

  const wrapper = document.createElement('div');
  wrapper.className = 'mojo-mobile-account-nav';

  const label = document.createElement('label');
  label.htmlFor = 'mojo-account-section';
  label.textContent = 'My account';

  const select = document.createElement('select');
  select.id = label.htmlFor;
  select.className = 'form__control';
  links.forEach((link) => {
    const selected = link.getAttribute('aria-current') === 'page' || link.classList.contains('active');
    select.add(new Option(link.textContent.trim(), link.href, false, selected));
  });
  select.addEventListener('change', () => window.location.assign(select.value));

  wrapper.append(label, select);
  nav.before(wrapper);
  nav.classList.add('mojo-has-mobile-selector');
};

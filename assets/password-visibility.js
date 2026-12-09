const mojoTogglePasswordVisibility = (event) => {
  const toggle = event.target.closest('.mojo-password-toggle');
  if (!toggle) return;

  const input = document.getElementById(toggle.getAttribute('aria-controls'));
  if (!input) return;

  const show = input.type === 'password';
  input.type = show ? 'text' : 'password';
  toggle.setAttribute('aria-pressed', String(show));
  toggle.textContent = show ? 'Hide password' : 'Show password';
};

const nav = document.querySelector('.mast nav');
const toggle = nav.querySelector('.menu-switch');
const products = nav.querySelector('details');
toggle.hidden = false;

function collapse() {
  toggle.setAttribute('aria-expanded', 'false');
  products.open = false;
}

toggle.addEventListener('click', () => {
  if (toggle.getAttribute('aria-expanded') === 'true') collapse();
  else toggle.setAttribute('aria-expanded', 'true');
});
nav.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (products.open) {
    products.open = false;
    products.querySelector('summary').focus();
  } else if (toggle.getAttribute('aria-expanded') === 'true') {
    collapse();
    toggle.focus();
  }
});
function dismiss(event) {
  if (!nav.contains(event.target)) collapse();
  else if (!products.contains(event.target)) products.open = false;
}
document.addEventListener('click', dismiss);
document.addEventListener('focusin', dismiss);
window.matchMedia('(max-width: 55rem)').addEventListener('change', collapse);
window.addEventListener('pageshow', collapse);

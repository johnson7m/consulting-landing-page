import { trackEvent } from './utils/analytics';

// Public hosted checkout only; no merchant credentials or customer data here.
const checkout = import.meta.env.VITE_BRANCH_SETUP_CHECKOUT_URL;
if (checkout) {
  try {
    const url = new URL(checkout);
    if (url.origin === 'https://buy.stripe.com' && !url.username && !url.password && url.pathname.length > 1) {
      const cta = document.querySelector('#setup-cta');
      cta.href = url.href;
      cta.textContent = 'View price & buy setup';
      cta.dataset.step = 'setup_checkout_open';
    }
  } catch { /* The no-payment inquiry remains available. */ }
}
document.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (link?.dataset.step) trackEvent('start_desk_cta', { placement: link.dataset.step });
  if (link?.dataset.interest) document.querySelector('[name="interest"]').value = link.dataset.interest;
  if (link?.id === 'setup-cta') document.querySelector('[name="interest"]').value = 'One-time branch setup';
});
if (import.meta.env.DEV) document.querySelector('form[name="branch-interest"]').addEventListener('submit', event => {
  event.preventDefault();
  document.querySelector('#form-message').textContent = 'Local preview: no request was sent. Requests are collected on the deployed Netlify site.';
});

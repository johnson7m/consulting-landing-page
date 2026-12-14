import { trackEvent } from './utils/analytics';

const checkout = import.meta.env.VITE_BRANCH_SETUP_CHECKOUT_URL;
const cta = document.querySelector('#setup-cta');
if (checkout && cta) {
  try {
    const url = new URL(checkout);
    if (url.origin === 'https://buy.stripe.com' && !url.username && !url.password && url.pathname.length > 1) {
      cta.href = url.href;
      cta.textContent = 'View price & buy setup';
      cta.dataset.step = 'setup_checkout_open';
    }
  } catch { /* Keep the inquiry path when checkout is not configured. */ }
}
document.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (link?.dataset.step) trackEvent('start_desk_cta', { placement: link.dataset.step });
  const interest = document.querySelector('select[name="interest"]');
  if (link?.dataset.interest && interest) interest.value = link.dataset.interest;
});
if (/^\/assessment-thank-you\/?$/.test(location.pathname)) trackEvent('assessment_thank_you_viewed',{page:'/assessment-thank-you'});
const inquiryForms = new Set(['branch-interest', 'contact', 'systems-help', 'field-notes']);
for (const form of document.forms) {
  if (!inquiryForms.has(form.name)) continue;
  form.addEventListener('submit', event => {
    if (!import.meta.env.DEV) {
      trackEvent('inquiry_submit_attempt', { form: form.name });
      return;
    }
    event.preventDefault();
    form.querySelector('[role="status"]').textContent = 'Local preview: no request was sent. Requests are collected on the deployed Netlify site.';
  });
}

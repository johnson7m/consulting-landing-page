import { trackEvent } from './utils/analytics';

const checkout = import.meta.env.VITE_BRANCH_SETUP_CHECKOUT_URL;
function selectInquiry() {
  // Previously distributed Start Desk links pointed at homepage fragments.
  if (location.pathname === '/' && ['#products', '#workflow', '#pricing', '#contact', '#recruiter-pilot', '#shared-pilot'].includes(location.hash)) {
    location.replace('/products/start-desk/' + (location.hash === '#products' ? '' : location.hash));
    return;
  }
  const interest = document.querySelector('select[name="interest"]');
  if (interest && ['#recruiter-pilot', '#shared-pilot'].includes(location.hash)) {
    interest.value = location.hash === '#recruiter-pilot' ? 'Recruiter Plus pilot' : 'Shared workspace pilot';
    document.querySelector('#contact').scrollIntoView();
  }
  const issue = document.querySelector('select[name="issue"]');
  if (issue && location.hash === '#ai-review') issue.value = 'AI workflow review';
}
selectInquiry();
window.addEventListener('hashchange', selectInquiry);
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
  if (link?.dataset.service) trackEvent('service_cta', { placement: link.dataset.service });
});
const inquiryForms = new Set(['branch-interest', 'contact', 'systems-help', 'field-notes']);
for (const form of document.forms) {
  // A contact input named "name" shadows HTMLFormElement.name.
  const formName = form.getAttribute('name');
  if (!inquiryForms.has(formName)) continue;
  form.addEventListener('submit', event => {
    if (!import.meta.env.DEV) {
      trackEvent('inquiry_submit_attempt', { form: formName });
      return;
    }
    event.preventDefault();
    form.querySelector('[role="status"]').textContent = 'Local preview: no request was sent. Requests are collected on the deployed Netlify site.';
  });
}

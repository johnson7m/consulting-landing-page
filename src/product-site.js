import { trackEvent } from './utils/analytics';
import { inquiryError, submitInquiry } from './utils/inquiry';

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
  const send = form.querySelector('button[type=submit]');
  const status = form.querySelector('[role="status"]');
  window.addEventListener('pageshow', event => {
    if (event.persisted) {
      send.disabled = false;
      status.textContent = '';
    }
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (send.disabled) return;
    if (import.meta.env.DEV) {
      status.textContent = 'Local preview: no request was sent. Requests are collected on the deployed Netlify site.';
      return;
    }
    send.disabled = true;
    status.textContent = 'Sending…';
    trackEvent('inquiry_submit_attempt', { form: formName });
    try {
      await submitInquiry(form);
    } catch {
      status.textContent = inquiryError;
      send.disabled = false;
    }
  });
}

// Shared by the static pages and the separately packaged public Start Desk.
// Do not install the Google tag in the internal workspace or on previews.
const measurementId = 'G-LW4TY75CYD';
const production = location.origin === 'https://visiblegap.com';
const preferenceKey = 'visiblegap.analytics.v1';
const optOutKey = 'ga-disable-' + measurementId;
const panel = document.getElementById('analytics-choice');
const path = location.pathname.replace(/\/index\.html$|\/$/, '') + '/';
const pages = new Set([
  '/', '/consulting/', '/help-desk/', '/privacy/', '/assessment/', '/start-desk/',
  '/ai-services/', '/products/start-desk/', '/products/reconcile/',
  '/guides/', '/guides/first-day-staffing-handoff/', '/guides/staffing-timesheet-closeout/',
  '/branch-request-received/', '/field-notes-requested/', '/assessment-thank-you/',
]);
const receipts = new Map([
  ['/branch-request-received/', 'inquiry_confirmation_viewed'],
  ['/field-notes-requested/', 'field_notes_confirmation_viewed'],
  ['/assessment-thank-you/', 'assessment_thank_you_viewed'],
]);
const placements = new Set([
  'nav_open_desk', 'hero_quick_tour', 'hero_setup', 'workflow_quick_tour', 'workflow_closeout',
  'pricing_open_desk', 'recruiter_pilot', 'shared_pilot', 'services_setup', 'services_help',
  'setup_interest', 'setup_sample', 'setup_tour', 'setup_checkout_open', 'systems_help_intake',
  'guide_tour', 'guide_sample', 'guide_closeout', 'closeout_diagnostic',
]);
const forms = new Set(['branch-interest', 'contact', 'systems-help', 'field-notes', 'assessment']);
const deskEvents = new Set(['tour_started', 'tour_completed', 'desk_plans_viewed']);
let installed = false;
let opener;

function choice() {
  try {
    const value = localStorage.getItem(preferenceKey);
    return value === 'yes' || value === 'no' ? value : null;
  } catch {
    // Do not prompt or collect when this browser cannot retain a preference.
    return 'no';
  }
}

function tag() {
  window.dataLayer.push(arguments);
}

// Never pass a full referrer, search string, page fragment or free-form campaign value.
function referrer() {
  if (!document.referrer) return '';
  const { hostname } = new URL(document.referrer);
  const known = ['visiblegap.com', 'google.com', 'bing.com', 'linkedin.com', 'duckduckgo.com'];
  const site = known.find(domain => hostname === domain || hostname.endsWith('.' + domain));
  return site ? 'https://' + site + '/' : '';
}

function enable() {
  if (!production || !pages.has(path)) return;
  window[optOutKey] = false;
  if (installed) {
    tag('consent', 'update', { analytics_storage: 'granted' });
    return;
  }
  installed = true;
  window.dataLayer = window.dataLayer || [];
  tag('consent', 'default', {
    analytics_storage: 'denied', ad_storage: 'denied',
    ad_user_data: 'denied', ad_personalization: 'denied',
  });
  tag('consent', 'update', { analytics_storage: 'granted' });
  // Set global defaults before initialization. A destination config alone
  // can arrive after an automatic page view using the browser's raw URL.
  tag('set', {
    allow_google_signals: false, allow_ad_personalization_signals: false,
    page_location: location.origin + path, page_referrer: referrer(),
    send_page_view: false,
  });
  tag('js', new Date());
  tag('config', measurementId, { send_page_view: false });
  tag('event', 'page_view');
  if (receipts.has(path)) tag('event', receipts.get(path));
  if (path === '/start-desk/') tag('event', 'start_desk_open');
  const script = document.createElement('script');
  script.async = true;
  script.referrerPolicy = 'no-referrer';
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
  document.head.append(script);
}

function disable() {
  if (!production) return;
  window[optOutKey] = true;
  if (installed) tag('consent', 'update', { analytics_storage: 'denied' });
  try {
    for (const cookie of ['_ga', '_ga_' + measurementId.slice(2)]) {
      document.cookie = cookie + '=; Max-Age=0; Path=/; Secure';
      document.cookie = cookie + '=; Max-Age=0; Path=/; Domain=visiblegap.com; Secure';
    }
  } catch {
    // Cookies may also be blocked. Collection is still disabled.
  }
}

// Only copy known labels. Do not push caller-provided objects into dataLayer.
window.addEventListener('visible-gap-analytics', ({ detail }) => {
  if (!installed || window[optOutKey] || choice() !== 'yes') return;
  const { event, properties } = detail || {};
  if (path === '/start-desk/') {
    if (deskEvents.has(event)) tag('event', event);
  } else if (event === 'service_cta' && ['review', 'example', 'scope'].includes(properties?.placement)) {
    tag('event', event, { placement: properties.placement });
  } else if (event === 'start_desk_cta' && placements.has(properties?.placement)) {
    tag('event', event, { placement: properties.placement });
  } else if (event === 'inquiry_submit_attempt' && forms.has(properties?.form)) {
    tag('event', event, { inquiry_type: properties.form });
  } else if (path === '/assessment/' && ['assessment_started', 'assessment_completed'].includes(event)) {
    tag('event', event);
  }
});

function syncChoice() {
  const value = choice();
  if (value === 'yes') {
    if (!installed || window[optOutKey]) enable();
  } else if (installed || value === 'no') disable();
  if (panel) panel.hidden = !!value;
  for (const label of document.querySelectorAll('[data-analytics-status]')) {
    label.textContent = value === 'yes' ? 'On' : 'Off';
  }
}

if (panel) {
  for (const button of document.querySelectorAll('[data-analytics-settings]')) {
    button.hidden = false;
    button.addEventListener('click', () => {
      opener = button;
      panel.hidden = false;
      panel.focus();
    });
  }
  for (const button of panel.querySelectorAll('[data-analytics-choice]')) {
    button.addEventListener('click', () => {
      const value = button.dataset.analyticsChoice;
      try {
        localStorage.setItem(preferenceKey, value);
      } catch {
        disable();
        if (value === 'no') {
          panel.hidden = true;
          opener?.focus();
        } else {
          panel.querySelector('[role="status"]').textContent =
            'Analytics is off. This browser could not save your choice.';
        }
        return;
      }
      syncChoice();
      opener?.focus();
      opener = null;
    });
  }
}
window.addEventListener('storage', event => {
  if (event.key === preferenceKey || event.key === null) syncChoice();
});
window.addEventListener('pageshow', event => { if (event.persisted) syncChoice(); });
syncChoice();

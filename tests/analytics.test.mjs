import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../public/site-analytics.js', import.meta.url), 'utf8');
const id = 'G-LW4TY75CYD';

// Run the actual script with a captured tag loader. No network or real cookies.
function browser({ pathname = '/', origin = 'https://visiblegap.com', preference = 'yes' } = {}) {
  const scripts = [];
  const handlers = {};
  const window = { addEventListener: (name, callback) => { handlers[name] = callback; } };
  const document = {
    referrer: 'https://www.google.com/search?q=PRIVATE',
    head: { append: script => scripts.push(script.src) },
    createElement: () => ({}),
    getElementById: () => null,
    querySelectorAll: () => [],
  };
  const localStorage = { getItem() {
    if (preference === 'blocked') throw new Error('disabled');
    return preference;
  } };
  runInNewContext(source, { window, document, localStorage, URL, location: {
    origin, pathname, search: '?email=PRIVATE', hash: '#PRIVATE',
  } });
  return {
    scripts, window,
    events: () => JSON.parse(JSON.stringify((window.dataLayer || [])
      .filter(command => command[0] === 'event').map(command => Array.from(command).slice(1)))),
    emit: (event, properties) => handlers['visible-gap-analytics']({ detail: { event, properties } }),
    change: value => { preference = value; handlers.storage({ key: 'visiblegap.analytics.v1' }); },
  };
}

test('no tag or event queue without consent, on a preview, or on an unknown path', () => {
  for (const options of [
    { preference: null }, { preference: 'no' }, { preference: 'blocked' },
    { origin: 'http://localhost:5173' }, { origin: 'https://deploy-preview-1--visiblegap.netlify.app' },
    { pathname: '/private' },
  ]) {
    const site = browser(options);
    site.emit('start_desk_cta', { placement: 'hero_setup' });
    assert.deepEqual(site.scripts, []);
    assert.equal(site.window.dataLayer, undefined);
  }
});

test('only fixed service placements are allowed, never form text or agent summaries', () => {
  const site = browser({ pathname: '/products/reconcile/' });
  site.emit('service_cta', { placement: 'PRIVATE' });
  site.emit('service_cta', { placement: 'review', summary: 'PRIVATE' });
  site.emit('comparison', { matched: 1 });
  assert.deepEqual(site.events(), [['page_view'], ['service_cta', { placement: 'review' }]]);
});

test('sanitize global URLs and suppress automatic page views before the tag starts', () => {
  const site = browser({ pathname: '/guides/' });
  const queue = site.window.dataLayer;
  const defaults = queue.findIndex(cmd => cmd[0] === 'set');
  assert(defaults >= 0 && defaults < queue.findIndex(cmd => cmd[0] === 'js'));
  assert(defaults < queue.findIndex(cmd => cmd[0] === 'config'));
  assert.equal(queue[defaults][1].page_location, 'https://visiblegap.com/guides/');
  assert.equal(queue[defaults][1].page_referrer, 'https://google.com/');
  assert.equal(queue[defaults][1].send_page_view, false);
  assert.deepEqual(site.events(), [['page_view']]);
});

test('grant only starts future tracking and cross-tab withdrawal suppresses events', () => {
  const site = browser({ preference: null });
  site.emit('start_desk_cta', { placement: 'hero_setup' });
  site.change('yes');
  site.change('yes');
  assert.deepEqual(site.scripts, ['https://www.googletagmanager.com/gtag/js?id=' + id]);
  assert.deepEqual(site.events(), [['page_view']]);
  site.change('no');
  assert.equal(site.window['ga-disable-' + id], true);
  site.emit('inquiry_submit_attempt', { form: 'contact' });
  assert.deepEqual(site.events(), [['page_view']]);
});

test('only fixed CTA and form values reach GA, never assessment results or full URLs', () => {
  const site = browser({ pathname: '/assessment' });
  site.emit('assessment_completed', { grade: 'PRIVATE', score: 100 });
  site.emit('assessment_grade_generated', { grade: 'PRIVATE' });
  site.emit('start_desk_cta', { placement: 'PRIVATE' });
  site.emit('start_desk_cta', { placement: 'hero_setup', extra: 'PRIVATE' });
  site.emit('inquiry_submit_attempt', { form: 'contact', email: 'PRIVATE' });
  site.emit('inquiry_submit_attempt', { form: 'PRIVATE' });
  assert.deepEqual(site.events(), [
    ['page_view'], ['assessment_completed'], ['start_desk_cta', { placement: 'hero_setup' }],
    ['inquiry_submit_attempt', { inquiry_type: 'contact' }],
  ]);
  assert.doesNotMatch(JSON.stringify(site.window.dataLayer), /PRIVATE|score|grade/);
});

test('desk signals contain no assignment values and receipt views are not sales', () => {
  const site = browser({ pathname: '/start-desk/' });
  site.emit('tour_started');
  site.emit('export_csv', { file: 'PRIVATE' });
  site.emit('tour_completed', { worker: 'PRIVATE' });
  assert.deepEqual(site.events(), [['page_view'], ['start_desk_open'], ['tour_started'], ['tour_completed']]);
  assert.deepEqual(browser({ pathname: '/branch-request-received/' }).events(),
    [['page_view'], ['inquiry_confirmation_viewed']]);
});

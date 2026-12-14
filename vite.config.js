import { readFileSync } from 'node:fs';
import { env } from 'node:process';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const pages = ['index', 'consulting/index', 'assessment/index', 'assessment-thank-you/index',
  'branch-request-received/index', 'guides/index', 'guides/staffing-timesheet-closeout/index',
  'guides/first-day-staffing-handoff/index', 'help-desk/index', 'field-notes-requested/index', 'privacy/index'];
const partials = ['header','footer'].map(name => [name, new URL('./src/site/' + name + '.html', import.meta.url)]);
const preview = ['deploy-preview', 'branch-deploy'].includes(env.CONTEXT);

export default defineConfig({
  define: preview ? { 'import.meta.env.VITE_BRANCH_SETUP_CHECKOUT_URL': 'undefined' } : {},
  plugins: [react(), tailwindcss(), {
    name: 'public-site-shell',
    generateBundle() {
      if (preview) this.emitFile({type: 'asset', fileName: '_headers', source: '/*\n  X-Robots-Tag: noindex\n'});
    },
    transformIndexHtml: { order: 'pre', handler(html) {
      for (const [name,file] of partials) html = html.replace('<!-- site:' + name + ' -->', () => readFileSync(file, 'utf8'));
      return html;
    }},
    configureServer(server) { mountPageEntries(server); },
    configurePreviewServer(server) { mountPageEntries(server); },
  }],
  build: { rolldownOptions: { input: pages.map(page => page + '.html') } },
});

function mountPageEntries(server) {
  server.middlewares.use((req, _res, next) => {
    const url = new URL(req.url, 'http://localhost');
    const path = url.pathname.replace(/\/$/, '');
    if (path === '/start-desk' || pages.includes(path.slice(1) + '/index')) req.url = path + '/index.html' + url.search;
    next();
  });
}

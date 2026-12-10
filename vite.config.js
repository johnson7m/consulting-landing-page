import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const pages = ['index', 'consulting/index', 'assessment/index', 'assessment-thank-you/index',
  'branch-request-received/index', 'guides/index', 'guides/staffing-timesheet-closeout/index',
  'guides/first-day-staffing-handoff/index'];
const partials = ['header','footer'].map(name => [name, new URL('./src/site/' + name + '.html', import.meta.url)]);

export default defineConfig({
  plugins: [react(), tailwindcss(), {
    name: 'public-site-shell',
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

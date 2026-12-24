import { renderRoster } from './src/site/render-roster.js';
import { readFileSync } from 'node:fs';
import { env } from 'node:process';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';

const icons = { ArrowRight, ArrowUpRight, ChevronDown, Menu, X };
const pages = ['index', 'ai-services/index', 'products/start-desk/index', 'products/reconcile/index',
  'consulting/index', 'assessment/index', 'assessment-thank-you/index',
  'branch-request-received/index', 'guides/index', 'guides/staffing-timesheet-closeout/index',
  'guides/first-day-staffing-handoff/index', 'help-desk/index', 'field-notes-requested/index', 'privacy/index'];
const partials = ['header','footer'].map(name => [name, new URL('./src/site/' + name + '.html', import.meta.url)]);
const preview = ['deploy-preview', 'branch-deploy'].includes(env.CONTEXT);

export default defineConfig({
  plugins: [react(), tailwindcss(), {
    name: 'public-site-shell',
    generateBundle() {
      for (const font of ['dm-sans', 'fraunces']) {
        const path = new URL('./node_modules/@fontsource-variable/' + font + '/LICENSE', import.meta.url);
        this.emitFile({ type: 'asset', fileName: 'fonts/' + font + '-license.txt', source: readFileSync(path, 'utf8') });
      }
      const headers = [
        '/*',
        '  X-Content-Type-Options: nosniff',
        '  Referrer-Policy: strict-origin-when-cross-origin',
        '  Permissions-Policy: camera=(), microphone=(), geolocation=()',
        "  Content-Security-Policy: base-uri 'self'; object-src 'none'; form-action 'self'; frame-ancestors 'none'",
      ];
      if (preview) headers.push('  X-Robots-Tag: noindex');
      this.emitFile({type: 'asset', fileName: '_headers', source: headers.join('\n') + '\n'});
    },
    transformIndexHtml: { order: 'pre', handler(html) {
      for (const [name,file] of partials) html = html.replace('<!-- site:' + name + ' -->', () => readFileSync(file, 'utf8'));
      if (html.includes('<!-- roster:art -->')) html = renderRoster(html);
      return html.replace(/<!-- icon:(\w+) -->/g, (_, name) =>
        renderToStaticMarkup(createElement(icons[name], { 'aria-hidden': true, strokeWidth: 1.8 })));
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

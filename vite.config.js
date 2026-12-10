import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss(), {
    name: 'local-netlify-routes',
    configureServer(server) { addLocalRoutes(server); },
    configurePreviewServer(server) { addLocalRoutes(server); },
  }],
  build: { rolldownOptions: { input: ['index.html', 'consulting/index.html', 'guides/staffing-timesheet-closeout/index.html'] } },
});

function addLocalRoutes(server) {
  server.middlewares.use((req, _res, next) => {
    const url = new URL(req.url, 'http://localhost');
    const path = url.pathname.replace(/\/$/, '');
    if (['/assessment', '/assessment-thank-you'].includes(path)) req.url = '/consulting/index.html' + url.search;
    if (path === '/start-desk') req.url = '/start-desk/index.html' + url.search;
    next();
  });
}

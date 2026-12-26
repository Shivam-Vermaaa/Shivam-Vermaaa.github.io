import { defineConfig, type Plugin } from 'vite';
import { LINKS } from './src/site';
import { page } from './src/html/page';

/** Writes the whole page into index.html, so it can be read without JavaScript. */
const staticPage = (): Plugin => ({
  name: 'static-page',
  transformIndexHtml: { order: 'pre', handler: html => html.replace('<!--page-->', page()) },
  buildEnd() {
    const missing = LINKS.filter(l => !l.href).map(l => l.label);
    if (missing.length) this.warn(`No link yet for: ${missing.join(', ')}. Add them in src/site.ts.`);
    if (!process.env.VITE_CONTACT_ENDPOINT) this.warn('No VITE_CONTACT_ENDPOINT. The form will tell visitors it is not connected.');
  },
});

/** Local only: answers the form so the confirmation can be seen. It sends and stores nothing. */
const formTest = (): Plugin => ({
  name: 'form-test',
  configureServer(server) {
    server.middlewares.use('/__form-test', (req, res) => { req.resume(); req.on('end', () => { res.statusCode = 204; res.end(); }); });
  },
});

export default defineConfig({ plugins: [staticPage(), formTest()], build: { target: 'es2022', assetsInlineLimit: 0 } });

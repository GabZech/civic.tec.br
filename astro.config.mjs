import vercel from '@astrojs/vercel';
import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'server',
  adapter: vercel(),
  devToolbar: { enabled: false },
  // Nothing inline, so the content security policy can refuse inline code.
  build: { inlineStylesheets: 'never' },
  vite: {
    build: { assetsInlineLimit: 0 },
    // PGlite loads its own files from node_modules at run time.
    ssr: { external: ['@electric-sql/pglite', 'pg'] },
  },
  // Behind the host's proxy the original address arrives in forwarded headers.
  security: {
    allowedDomains: [
      { hostname: 'civic.tec.br', protocol: 'https' },
      { hostname: '**.vercel.app', protocol: 'https' },
    ],
  },
});

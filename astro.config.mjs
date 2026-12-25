import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import tailwindcss from '@tailwindcss/vite';

const isGitHubPages = process.env.GITHUB_PAGES === 'true';
const isHostinger = process.env.HOSTINGER_BUILD === 'true';
const isStaticOnly = isGitHubPages || isHostinger;

export default defineConfig({
  site: isGitHubPages ? 'https://dwn10.github.io' : 'https://www.ecuador-it.com',
  ...(isGitHubPages ? { base: '/ecuador-it-v2' } : {}),
  output: 'static',
  devToolbar: {
    enabled: false,
  },
  ...(isStaticOnly
    ? {}
    : {
        adapter: vercel({
          webAnalytics: { enabled: false },
        }),
      }),
  integrations: [
    react(),
    sitemap({
      filter: (page) => !page.includes('/api/'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    build: {
      sourcemap: false,
    },
    esbuild: isStaticOnly
      ? {
          drop: ['console', 'debugger'],
          legalComments: 'none',
        }
      : undefined,
  },
});

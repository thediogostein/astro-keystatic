// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import markdoc from '@astrojs/markdoc';
import keystatic from '@keystatic/astro';
import { defineConfig, fontProviders } from 'astro/config';

// Skip Keystatic admin UI in production builds (Cloudflare Pages).
// The admin is only needed locally for content editing.
const isProductionBuild = !process.argv.includes('dev');
if (isProductionBuild) {
  process.env.SKIP_KEYSTATIC = 'true';
}

// https://astro.build/config
export default defineConfig({
  site: 'https://astro-keystatic.pages.dev',
  output: 'static',
  integrations: [
    react(),
    markdoc(),
    mdx(),
    sitemap(),
    // Keystatic admin only in dev mode (local editing via npm run dev).
    // Skipped in production builds to avoid requiring an SSR adapter.
    ...(isProductionBuild ? [] : [keystatic()]),
  ],
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Atkinson',
      cssVariable: '--font-atkinson',
      fallbacks: ['sans-serif'],
      options: {
        variants: [
          {
            src: ['./src/assets/fonts/atkinson-regular.woff'],
            weight: 400,
            style: 'normal',
            display: 'swap',
          },
          {
            src: ['./src/assets/fonts/atkinson-bold.woff'],
            weight: 700,
            style: 'normal',
            display: 'swap',
          },
        ],
      },
    },
  ],
});

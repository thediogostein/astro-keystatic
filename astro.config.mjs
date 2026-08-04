// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import markdoc from '@astrojs/markdoc';
import keystatic from '@keystatic/astro';
import cloudflare from '@astrojs/cloudflare';
import node from '@astrojs/node';
import { defineConfig, fontProviders, sessionDrivers } from 'astro/config';

const isDev = process.argv.includes('dev');

// https://astro.build/config
export default defineConfig({
  site: 'https://astro-keystatic.thediogostein.workers.dev',
  output: 'static',
  // Use filesystem session driver to prevent the Cloudflare adapter
  // from auto-configuring a KV namespace (which would need a real KV ID).
  session: { driver: sessionDrivers.memory() },
  // Use Node.js adapter for local dev (Keystatic needs Node.js APIs).
  // Use Cloudflare adapter for production builds (Workers).
  adapter: isDev ? node({ mode: 'standalone' }) : cloudflare(),
  integrations: [react(), markdoc(), mdx(), sitemap(), keystatic()],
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

# Astro Blog with Keystatic CMS

A fast, content-driven blog powered by **Astro** and **Keystatic CMS**, hosted on **Cloudflare Pages**.

## Features

- ⚡ Astro 7 with static site generation
- ✍️ Keystatic CMS — rich Markdoc editor for non-technical users
- 🌐 Cloudflare Pages hosting with global CDN
- 📝 GitHub-backed content: edits commit directly to the repo, auto-redeploy
- 🔍 SEO-friendly with sitemap, RSS, and Open Graph
- 🖼️ Hero images with Astro's Image component

## Quick Start

```bash
npm install
npm run dev
```

Visit `http://localhost:4321` for the blog and `http://localhost:4321/keystatic` for the CMS.

## Editing Content

### Local (development)
Keystatic runs in **local mode** — edits `.mdoc` files directly in `src/content/blog/`. Start the dev server and visit `/keystatic`.

### Production (deployed)
Keystatic runs in **GitHub mode** — authenticated users with write access can edit content via the deployed admin at `/keystatic`. Changes commit to the repo and trigger a Cloudflare Pages redeploy.

See [DEPLOY.md](./DEPLOY.md) for full deployment instructions.

## Commands

| Command             | Action                                     |
| :------------------ | :----------------------------------------- |
| `npm install`       | Install dependencies                       |
| `npm run dev`       | Start dev server at `localhost:4321`       |
| `npm run build`     | Build production site to `./dist/`         |
| `npm run preview`   | Preview production build locally           |

## Project Structure

```
src/
├── content/blog/       # Blog posts as .mdoc (Keystatic-managed)
├── pages/              # Astro routes (index, about, blog)
├── layouts/            # Page layouts (BlogPost)
├── components/         # UI components (Header, Footer, etc.)
└── styles/             # Global CSS

keystatic.config.ts     # Keystatic CMS configuration
astro.config.mjs        # Astro + integrations config
wrangler.toml           # Cloudflare Pages config
```

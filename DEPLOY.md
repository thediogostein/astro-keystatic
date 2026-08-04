# Deploying to Cloudflare Pages

## Prerequisites

- A GitHub repository with this code
- A Cloudflare account
- Git installed locally

## Step 1: Push to GitHub

```bash
git add .
git commit -m "Astro blog with Keystatic CMS"
git push origin main
```

## Step 2: Connect Cloudflare Pages

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create application** → **Pages** → **Connect to Git**
2. Select your GitHub repository
3. Configure build settings:
   - **Framework preset**: Astro
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. Click **Save and Deploy**

Cloudflare will build and deploy your site to `https://<project-name>.pages.dev`.

## Step 3: Set Up Keystatic GitHub Mode

The deployed admin at `https://your-site.pages.dev/keystatic` needs GitHub OAuth to commit content changes.

### 3a. Start Keystatic locally first

```bash
npm run dev
```

Visit `http://localhost:4321/keystatic` — Keystatic detects it's in local mode and lets you create content directly. This also works for testing.

### 3b. Set up GitHub OAuth for deployed admin

1. Add these **environment variables** in your Cloudflare Pages dashboard:
   - Go to your Pages project → **Settings** → **Environment variables**
   - Add the following variables (you'll get these from Keystatic's GitHub App setup):

| Variable | Description |
|----------|-------------|
| `KEYSTATIC_GITHUB_CLIENT_ID` | From your GitHub App |
| `KEYSTATIC_GITHUB_CLIENT_SECRET` | From your GitHub App |
| `KEYSTATIC_SECRET` | A random secret string (generate with `openssl rand -hex 32`) |
| `PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` | Your GitHub App's slug |
| `KEYSTATIC_GITHUB_REPO_OWNER` | Your GitHub username or org |
| `KEYSTATIC_GITHUB_REPO_NAME` | Your repository name |

2. Redeploy from the Cloudflare dashboard after adding variables.

### 3c. Create the GitHub App

1. Visit `https://your-site.pages.dev/keystatic`
2. Click **Sign in with GitHub**
3. Follow the wizard to create a GitHub App (Keystatic guides you through this)
4. Once created, fill in the environment variables and redeploy.

## How Content Editing Works

1. Non-technical users visit `https://your-site.pages.dev/keystatic`
2. They sign in with their GitHub account (must have write access to the repo)
3. They create/edit blog posts in the rich Markdoc editor
4. Saving commits directly to the `main` branch of the repo
5. Cloudflare Pages detects the commit and automatically redeploys
6. New content is live within ~1-2 minutes

## Local Development

```bash
# Install dependencies
npm install

# Start dev server (Keystatic in local mode — edits files directly)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

In local mode, Keystatic writes `.mdoc` files directly to `src/content/blog/`. No GitHub setup needed.

## Project Structure

```
src/
├── content/blog/       # Blog posts as .mdoc files (Keystatic manages these)
├── pages/              # Astro page routes
│   ├── index.astro     # Homepage
│   ├── about.astro     # About page
│   └── blog/           # Blog section
│       ├── index.astro       # All posts
│       └── [...slug].astro   # Individual post
├── layouts/            # Page layouts
├── components/         # Reusable UI components
└── styles/             # Global CSS

keystatic.config.ts     # Keystatic CMS configuration
astro.config.mjs        # Astro + integrations config
wrangler.toml           # Cloudflare Pages configuration
```

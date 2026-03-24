# DigiDecs

Subscription content for digital displays — landing page built with Svelte + GSAP.

## Getting started

```bash
npm install
npm run dev
```

## Building

```bash
npm run build
```

Output goes to `dist/`.

## Deploying to GitHub Pages

This repo includes a GitHub Actions workflow that auto-deploys on every push to `main`.

**Steps:**
1. Push this repo to GitHub
2. Go to **Settings → Pages**
3. Under **Source**, select **GitHub Actions**
4. Push to `main` — the site will deploy automatically

**Custom domain?**
- Change `base: '/digidecs/'` to `base: '/'` in `vite.config.js`
- Add your domain in **Settings → Pages → Custom domain**

## Stack

- [Svelte](https://svelte.dev/) — component framework
- [Vite](https://vitejs.dev/) — build tool
- [GSAP](https://gsap.com/) — animations & scroll triggers

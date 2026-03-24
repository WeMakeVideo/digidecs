import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'

// Use '/' for Vercel and custom domains
// Use '/digidecs/' only if deploying to GitHub Pages at username.github.io/digidecs
const base = process.env.GITHUB_PAGES === 'true' ? '/digidecs/' : '/'

export default defineConfig({
  plugins: [svelte()],
  base,
})

import { paraglideVitePlugin } from '@inlang/paraglide-js'
import adapter from '@sveltejs/adapter-node'
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte'
import tailwindcss from '@tailwindcss/vite'
import { withPwa } from '@vite-pwa/sveltekit'
import { defineConfig } from 'vite'

import pkg from './package.json' with { type: 'json' }

export default defineConfig({
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
    // see https://vite-pwa-org.netlify.app/frameworks/sveltekit.html#generate-custom-service-worker
    'process.env.NODE_ENV':
      process.env.NODE_ENV === 'production' ? '"production"' : '"development"',
  },
  plugins: [
    paraglideVitePlugin({
      project: './project.inlang',
      outdir: './src/lib/paraglide',
      strategy: ['preferredLanguage', 'baseLocale'],
    }),
    tailwindcss(),
    withPwa(
      { preprocess: vitePreprocess(), adapter: adapter(), serviceWorker: { register: false } },
      {
        registerType: 'autoUpdate',
        // null because 'auto' uses Vite's transformIndexHtml hook, which only runs
        // during the Vite build/dev pass — it never fires for pages rendered at
        // request time by the adapter-node server. The registration script is
        // injected manually in src/app.html instead.
        injectRegister: null,
        strategies: 'buildSW',
        filename: 'service-worker.js',
        devOptions: {
          enabled: true,
          type: 'module',
        },
        manifest: {
          id: '/',
          name: 'Pearls',
          short_name: 'Pearls',
          description: 'The board game Pearls',
          theme_color: '#f9fafb',
          background_color: '#f9fafb',
          display: 'standalone',
          start_url: '/',
          icons: [
            { src: 'pwa-64x64.png', sizes: '64x64', type: 'image/png' },
            { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
            { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
            {
              src: 'maskable-icon-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        buildSW: {
          swSrc: 'src/pwa-worker.ts',
          globPatterns: ['**/*.{js,css,png,svg,woff,woff2,ttf,eot,ico}'],
        },
      },
    ),
  ],
})

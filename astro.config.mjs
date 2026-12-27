import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'
import react from '@astrojs/react'
import mdx from '@astrojs/mdx'
import rehypeSlug from 'rehype-slug'
import rehypeToc from '@jsdevtools/rehype-toc'
import vercel from '@astrojs/vercel'
import pagefind from './integrations/pagefind.mjs'
import sentryViteCompat from './integrations/sentry-vite-compat.mjs'
import { transformerNotationHighlight } from '@shikijs/transformers'
import istanbul from 'vite-plugin-istanbul'

import sentry from '@sentry/astro'

// https://astro.build/config
export default defineConfig({
  output: 'server',
  // Storage-blocking tests otherwise trigger the toolbar error overlay in other tabs.
  devToolbar: { enabled: process.env.E2E_GITHUB_FIXTURE !== 'true' },
  site: process.env.VERCEL
    ? 'https://andrewusher.dev'
    : 'http://localhost:4321',
  adapter: vercel({
    webAnalytics: {
      enabled: true,
    },
  }),
  vite: {
    plugins: [
      tailwindcss(),
      sentryViteCompat(),
      ...(process.env.E2E_COVERAGE === 'true'
        ? [
            istanbul({
              include: 'src/**',
              extension: ['.js', '.ts', '.tsx'],
            }),
          ]
        : []),
    ],
  },
  integrations: [
    react(),
    mdx({
      rehypePlugins: [
        rehypeSlug,
        [
          rehypeToc,
          {
            headings: ['h1', 'h2', 'h3'],
            cssClasses: {
              toc: 'toc',
              list: 'toc-list',
              listItem: 'toc-item',
              link: 'toc-link',
            },
          },
        ],
      ],
      optimize: true,
    }),
    pagefind(),
    sentry({
      project: 'andrewusher-dev',
      org: 'andrew-usher',
      authToken: process.env.SENTRY_AUTH_TOKEN,
    }),
  ],
  markdown: {
    shikiConfig: {
      themes: {
        'github-dark': 'github-dark',
        'github-light': 'github-light',
        dracula: 'dracula',
        monokai: 'monokai',
        nord: 'nord',
      },
      defaultColor: false,
      wrap: true,
      transformers: [transformerNotationHighlight()],
    },
  },
})

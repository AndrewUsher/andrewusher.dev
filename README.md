# andrewusher.dev

[Andrew Usher’s personal site](https://andrewusher.dev) brings together his technical blog, journal, projects, and recent GitHub activity. Readers can search posts, browse by tag or date, follow a series, or subscribe via [RSS](https://andrewusher.dev/rss.xml).

## Run locally

Use Node.js 24.19.0 or newer and pnpm 12.21.0, as specified in [package.json](package.json).

```sh
pnpm install
pnpm dev
```

Open [localhost:4321](http://localhost:4321). To test search, run `pnpm dev:search` instead of `pnpm dev`. It builds the site and copies the Pagefind index into `public/pagefind/` before starting Astro. Rerun it after editing posts to refresh search results.

## Add or edit content

Create a Markdown or MDX file in the appropriate collection. Use the slug as the filename, for example `content/blog/my-first-post.md` with `slug: my-first-post`.

Every entry requires `title`, `date`, and `slug` in its frontmatter. The [collection schemas](src/content.config.js) define the remaining fields.

| Directory | Additional fields | Default publication status |
| --- | --- | --- |
| [Blog](content/blog/) | Optional `tags`, `series`, and `seriesOrder` | Draft |
| [Journal](content/journal/) | None | Draft |
| [Projects](content/projects/) | Required `summary` and `liveProjectLink` | Published |

The development server shows draft posts and journal entries. Set `isPublished: true` to include them in production. Set `isPublished: false` to hide a project from the projects page.

## How the site works

Astro 7 prerenders content pages and renders the homepage on demand on Vercel. React 19 powers interactive features such as search and recently viewed posts. Tailwind CSS 4 handles styling.

```mermaid
flowchart LR
    subgraph Build
        Content[Markdown and MDX] --> Pages[Blog, journal, and project pages]
        Pages --> Index[Pagefind search index]
    end
    subgraph Runtime
        Index --> Search[Search in the browser]
        GitHub[GitHub API] --> Home[Homepage]
        Pages -->|Blog post views| API[Views API]
        API <--> Redis[(Redis)]
    end
```

- Set `GITHUB_TOKEN` for authenticated GitHub requests. To use sample activity locally, run `E2E_GITHUB_FIXTURE=true pnpm dev`.
- Set `REDIS_URL` for post view counts and GitHub calendar caching. The view counter skips requests in development.

## Checks and builds

| Command | Purpose |
| --- | --- |
| `pnpm lint` | Check Astro and TypeScript types |
| `pnpm test` | Run Vitest once |
| `pnpm test:watch` | Open the Vitest UI in watch mode |
| `pnpm test:e2e` | Run Playwright browser tests |
| `pnpm build` | Build the site for Vercel and generate the search index |

See [astro.config.mjs](astro.config.mjs) for integrations and [vercel.json](vercel.json) for redirects.

# andrewusher.dev

This is the source for [andrewusher.dev](https://andrewusher.dev), where I write about software development, keep a journal, and share my projects. The homepage also shows my recent GitHub commits.

You can search the [blog](https://andrewusher.dev/blog), browse by tag or date, follow a series, or subscribe via [RSS](https://andrewusher.dev/rss.xml).

Select **Bookmark** on a blog post or post card to save it in this browser. While you have saved posts, the header and footer link to your [bookmarks](https://andrewusher.dev/bookmarks), where you can remove posts or export your reading list as Markdown.

## Run locally

Use Node.js 24.19.0 or newer and pnpm 12.21.0, as specified in [package.json](package.json).

```sh
pnpm install
pnpm dev
```

Open [localhost:4321](http://localhost:4321).

If you're working on search, start the server with `pnpm dev:search`. It builds the site and copies the Pagefind index to `public/pagefind/` before starting Astro. The index doesn't update as you write, so rerun the command to pick up edits.

## Add or edit content

Add a Markdown or MDX file to one of the directories below. Match the filename to the slug. For example, here's the frontmatter for `content/blog/my-first-post.md`.

```yaml
---
title: My first post
date: 2026-01-15
slug: my-first-post
---
```

All three [collections](src/content.config.js) require these fields.

| Directory | Additional fields | Default status |
| --- | --- | --- |
| [Blog](content/blog/) | Optional `tags`, `series`, and `seriesOrder` | Draft |
| [Journal](content/journal/) | None | Draft |
| [Projects](content/projects/) | Required `summary` and `liveProjectLink` | Published |

You can preview draft posts and journal entries locally. When you're ready to publish, add `isPublished: true` to the frontmatter. Projects are public by default. Use `isPublished: false` to hide one from the projects page.

## How the site works

Astro 7 builds the blog, journal, and projects pages ahead of time. Vercel renders the homepage on demand so it can show recent commits without a rebuild.

I use React 19 for search, bookmarks, and the list of recently viewed posts, and Tailwind CSS 4 for styling.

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

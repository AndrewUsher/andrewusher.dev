import { BookmarkIcon } from '@heroicons/react/24/outline'
import { useBookmarks, type Bookmark } from '../hooks/useBookmarks'

const ACTION =
  'inline-flex items-center gap-1 rounded-md border border-current px-3 py-1.5 text-sm font-medium hover:underline'

export function BookmarkButton({ slug, title }: Bookmark) {
  const { posts, toggle, ready } = useBookmarks()
  const saved = posts.some((post) => post.slug === slug)
  return (
    <button
      type="button"
      disabled={!ready}
      className={ACTION}
      aria-label={`Bookmark ${title}`}
      aria-pressed={saved}
      onClick={() => toggle({ slug, title })}
    >
      <BookmarkIcon className="size-4" fill={saved ? 'currentColor' : 'none'} />
      {saved ? 'Saved' : 'Bookmark'}
    </button>
  )
}

interface BookmarkLinkProps {
  footer?: boolean
}

export function BookmarkLink({ footer = false }: BookmarkLinkProps) {
  const { posts, temporary } = useBookmarks()
  if (!posts.length) return <></>

  if (footer) {
    return (
      <a href="/bookmarks" className="col-span-full hover:opacity-75">
        Bookmarks
      </a>
    )
  }

  return (
    <>
      <a
        href="/bookmarks"
        className="flex items-center gap-1 p-2 lg:ml-4 lg:text-xl dark:text-white"
        aria-label={`Bookmarks (${posts.length})`}
      >
        <BookmarkIcon className="size-5" />
        <span className="hidden lg:inline">Bookmarks</span>
        <span className="rounded-full bg-sky-100 px-2 text-sm font-semibold text-sky-900">
          {posts.length}
        </span>
      </a>
      {temporary && (
        <p
          role="status"
          className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-md rounded-lg bg-amber-100 p-3 text-center text-sm text-amber-950"
        >
          Browser storage is unavailable. Bookmark changes may be lost when you
          leave this page.
        </p>
      )}
    </>
  )
}

interface BookmarkListProps {
  catalog: Bookmark[]
}

export function BookmarkList({ catalog }: BookmarkListProps) {
  const { posts, toggle, clear, ready } = useBookmarks()
  if (!ready) return <p role="status">Loading bookmarks…</p>
  if (!posts.length) {
    return (
      <p>
        No bookmarks yet.{' '}
        <a className="underline" href="/blog">
          Browse the blog
        </a>{' '}
        and bookmark a post to read later.
      </p>
    )
  }

  const current = new Map(catalog.map((post) => [post.slug, post.title]))
  const items = posts.map((post) => ({
    ...post,
    title: current.get(post.slug) ?? post.title,
    href: current.has(post.slug) ? `/blog/${post.slug}` : null,
  }))

  function download() {
    const lines = items.map(({ title, href }) => {
      const label = title.replace(/\s+/g, ' ').replace(/[\\[\]*_`<>]/g, '\\$&')
      return href
        ? `- [${label}](<${new URL(href, window.location.origin)}>)`
        : `- ${label} (unavailable)`
    })
    const file = new Blob(['# Bookmarks\n\n', lines.join('\n'), '\n'], {
      type: 'text/markdown',
    })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(file)
    link.download = 'bookmarks.md'
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href), 1000)
  }

  return (
    <>
      <div className="flex flex-wrap gap-3">
        <button className={ACTION} onClick={download}>
          Export as Markdown
        </button>
        <button
          className={ACTION}
          onClick={() => {
            if (window.confirm('Remove all bookmarks?')) clear()
          }}
        >
          Clear all
        </button>
      </div>
      <ul className="mt-6 divide-y divide-slate-400/40">
        {items.map(({ slug, title, href }) => (
          <li
            key={slug}
            className="flex items-center justify-between gap-4 py-4"
          >
            {href ? (
              <a href={href} className="text-xl font-semibold hover:underline">
                {title}
              </a>
            ) : (
              <span>{title} (moved or unavailable)</span>
            )}
            <button
              className={ACTION}
              aria-label={`Remove ${title}`}
              onClick={() => toggle({ slug, title })}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </>
  )
}

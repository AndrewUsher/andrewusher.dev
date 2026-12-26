import { useSyncExternalStore } from 'react'

export interface Bookmark {
  slug: string
  title: string
}

const STORAGE_KEY = 'bookmarked-posts'
const INITIAL = { posts: [] as Bookmark[], temporary: false }
let state = INITIAL
const listeners = new Set<() => void>()

function publish(posts: Bookmark[], temporary: boolean) {
  state = { posts, temporary }
  listeners.forEach((listener) => listener())
}

function load() {
  if (state.temporary) return
  let raw
  try {
    raw = localStorage.getItem(STORAGE_KEY)
  } catch {
    publish(state.posts, true)
    return
  }

  try {
    const entries: unknown = JSON.parse(raw ?? '[]')
    const seen = new Set<string>()
    const posts = Array.isArray(entries)
      ? entries.filter((entry) => {
          if (
            typeof entry?.slug !== 'string' ||
            !entry.slug ||
            typeof entry.title !== 'string' ||
            seen.has(entry.slug)
          )
            return false
          seen.add(entry.slug)
          return true
        })
      : []
    publish(posts, false)
  } catch {
    publish([], false)
  }
}

function onStorage(event: StorageEvent) {
  if (event.key === STORAGE_KEY || event.key === null) load()
}

function subscribe(listener: () => void) {
  if (!listeners.size) {
    load()
    window.addEventListener('storage', onStorage)
  }
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
    if (!listeners.size) window.removeEventListener('storage', onStorage)
  }
}

function save(posts: Bookmark[]) {
  try {
    if (posts.length) localStorage.setItem(STORAGE_KEY, JSON.stringify(posts))
    else localStorage.removeItem(STORAGE_KEY)
  } catch {
    publish(posts, true)
    return
  }
  publish(posts, false)
}

function toggle(post: Bookmark) {
  const remaining = state.posts.filter((item) => item.slug !== post.slug)
  save(
    remaining.length === state.posts.length ? [post, ...remaining] : remaining,
  )
}

export function useBookmarks() {
  const snapshot = useSyncExternalStore(
    subscribe,
    () => state,
    () => INITIAL,
  )
  return {
    ...snapshot,
    ready: snapshot !== INITIAL,
    toggle,
    clear: () => save([]),
  }
}

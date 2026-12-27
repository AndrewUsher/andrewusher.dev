import { getCollection, render } from 'astro:content'
import { describe, expect, test, vi } from 'vitest'
import {
  mockPublishedProjects,
  mockUnpublishedProject,
} from '../../test/fixtures/projects'
import { renderAstroComponentWithReact } from '../../test/helpers'
import ProjectPage, { getStaticPaths } from './[slug].astro'
import { GET } from '../sitemap.xml'

vi.mock('astro:content', () => ({
  getCollection: vi.fn(),
  render: vi.fn(),
}))
vi.mock('../../lib/tags', () => ({ getAllTags: async () => [] }))
vi.mock('../../lib/archive', () => ({ getArchiveData: async () => [] }))

describe('project pages', () => {
  test('uses published slugs for routes and sitemap URLs', async () => {
    const projects = [
      { ...mockPublishedProjects[0]!, id: 'different-file' },
      mockUnpublishedProject,
    ]
    vi.mocked(getCollection)
      .mockResolvedValueOnce(projects)
      .mockResolvedValueOnce([])
      .mockResolvedValueOnce(projects)
    expect(await getStaticPaths()).toEqual([
      { params: { slug: 'toolzy' }, props: { project: projects[0] } },
    ])
    const xml = await (await GET({} as Parameters<typeof GET>[0])).text()
    expect(xml).toContain('/projects/toolzy</loc>')
    expect(xml).not.toContain('/projects/draft')
  })

  test('renders the Markdown body without requiring a main image', async () => {
    const { Content } = await import('../../../content/projects/toolzy.md')
    vi.mocked(render).mockResolvedValue({
      Content,
      headings: [],
      remarkPluginFrontmatter: {},
    })
    const { document } = await renderAstroComponentWithReact(ProjectPage, {
      props: {
        project: {
          ...mockPublishedProjects[0]!,
          body: '## One home for small tools',
        },
      },
    })
    expect(document.querySelector('article h2')?.textContent).toContain(
      'One home for small tools'
    )
    expect(document.querySelector('article img')).toBeNull()
  })

  test('shows the summary and links without an empty write-up', async () => {
    const { document } = await renderAstroComponentWithReact(ProjectPage, {
      props: { project: mockPublishedProjects[0]! },
    })
    expect(document.querySelector('article p')?.textContent).toBe(
      'A collection of web-based tools'
    )
    expect(document.querySelector('article a')).toHaveAttribute(
      'href',
      'https://toolzy.vercel.app/'
    )
    expect(document.querySelector('article .prose')).toBeNull()
  })
})

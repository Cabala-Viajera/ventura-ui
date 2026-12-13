import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'
import type { Post } from '@/models/Post'
import { SITE_URL } from '@/utils/constants'
import PostPage from './page'
import { getLocale } from 'next-intl/server'

const { fetchPost } = vi.hoisted(() => ({ fetchPost: vi.fn() }))

vi.mock('@utils/sanityClient', () => ({
  sanityClient: { fetch: fetchPost },
}))

vi.mock('@components', () => ({
  Error: () => null,
  Hero: () => null,
  ShareButtons: () => null,
}))

vi.mock('@/components/Sanity/SanityComponents', () => ({
  PortableTextImage: () => null,
}))

const post: Post = {
  _id: 'post-id',
  title: 'Guía de México: "rutas" & aventuras',
  description: 'Consejos para viajar: montaña, café & mar.',
  imgUrl: { asset: { url: 'https://cdn.sanity.io/image.jpg?a=1&b=2' } },
}

async function renderPost(overrides: Partial<Post> = {}) {
  const article = { ...post, ...overrides }
  fetchPost.mockResolvedValue(article)
  const page = await PostPage({
    params: Promise.resolve({ slug: 'test-post' }),
  })
  const html = renderToStaticMarkup(page)
  // Parse server HTML so HTML script termination is exercised, unlike innerHTML
  // assertions on a client-rendered React tree.
  const document = new DOMParser().parseFromString(html, 'text/html')
  return { article, document }
}

describe('article layout', () => {
  it('renders available article metadata and the featured image', async () => {
    const { document } = await renderPost({
      country: 'México',
      publishedAt: '2026-10-14T12:00:00Z',
    })
    expect(document.querySelector('h1')?.textContent).toBe(post.title)
    expect(document.querySelector('header')?.textContent).toContain('México')
    expect(document.querySelector('time')?.getAttribute('datetime')).toBe(
      '2026-10-14T12:00:00Z'
    )
    expect(document.querySelector('figure img')?.getAttribute('alt')).toBe(
      post.title
    )
  })

  it('uses the thumbnail when the main image is missing and omits invalid dates', async () => {
    const { document } = await renderPost({
      imgUrl: undefined,
      thumbnailImgUrl: {
        asset: { url: 'https://cdn.sanity.io/thumbnail.jpg' },
      },
      publishedAt: 'invalid',
    })
    expect(document.querySelector('figure img')).not.toBeNull()
    expect(document.querySelector('time')).toBeNull()
  })

  it('omits the featured image when neither image is available', async () => {
    const { document } = await renderPost({
      imgUrl: undefined,
      thumbnailImgUrl: undefined,
    })
    expect(document.querySelector('figure')).toBeNull()
  })
})

describe('article JSON-LD', () => {
  it('renders tip alerts from post content with formatted text', async () => {
    const { document } = await renderPost({
      content: [
        {
          _type: 'alert',
          _key: 'tip',
          title: 'Travel tip',
          body: [
            {
              _type: 'block',
              _key: 'tip-text',
              style: 'normal',
              markDefs: [],
              children: [
                {
                  _type: 'span',
                  _key: 'tip-span',
                  text: 'Bring water.',
                  marks: ['strong'],
                },
              ],
            },
          ],
        },
      ],
    })

    const alert = document.querySelector('aside')
    expect(alert?.classList.contains('bg-primary/15')).toBe(true)
    expect(alert?.textContent).toContain('Travel tip')
    expect(alert?.querySelector('strong')?.textContent).toBe('Bring water.')
  })

  it.each(['es', 'en'] as const)(
    'returns 404 when the slug has no published post in %s',
    async locale => {
      vi.mocked(getLocale).mockResolvedValueOnce(locale)
      fetchPost.mockResolvedValue(null)
      await expect(
        PostPage({ params: Promise.resolve({ slug: 'wrong-language' }) })
      ).rejects.toThrow('NEXT_HTTP_ERROR_FALLBACK;404')
      expect(fetchPost).toHaveBeenLastCalledWith(
        expect.stringContaining('language == $locale'),
        { locale, slug: 'wrong-language' },
        expect.objectContaining({ perspective: 'published' })
      )
    }
  )
  it.each(['title', 'description'] as const)(
    'contains injection payloads in %s without creating executable markup',
    async field => {
      const payload =
        '</script><script data-injected>window.injected = true</script><img data-injected src=x onerror="window.injected = true">'
      const { article, document } = await renderPost({ [field]: payload })

      expect(document.querySelectorAll('script')).toHaveLength(1)
      expect(document.querySelector('[data-injected]')).toBeNull()
      const script = document.querySelector(
        'script[type="application/ld+json"]'
      )
      expect(script).not.toBeNull()
      expect(JSON.parse(script!.textContent!)).toMatchObject({
        headline: article.title,
        description: article.description,
      })
    }
  )

  it('contains mixed-case script closing tags', async () => {
    const title = '</ScRiPt><script data-injected>alert(1)</script>'
    const { document } = await renderPost({ title })

    expect(document.querySelectorAll('script')).toHaveLength(1)
    expect(document.querySelector('[data-injected]')).toBeNull()
    const script = document.querySelector('script[type="application/ld+json"]')
    expect(JSON.parse(script!.textContent!).headline).toBe(title)
  })

  it('preserves ordinary text and structured data', async () => {
    const { document } = await renderPost()
    const script = document.querySelector('script[type="application/ld+json"]')

    expect(JSON.parse(script!.textContent!)).toEqual({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      inLanguage: 'es',
      headline: post.title,
      description: post.description,
      image: post.imgUrl?.asset?.url,
      mainEntityOfPage: `${SITE_URL}/test-post`,
    })
  })
})

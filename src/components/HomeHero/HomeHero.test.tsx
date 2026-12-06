import { render, screen } from '@testing-library/react'
import { createTranslator } from 'next-intl'
import { getLocale, getTranslations } from 'next-intl/server'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import en from '@/i18n/messages/en.json'
import es from '@/i18n/messages/es.json'
import HomeHero from './HomeHero'

const { fetch } = vi.hoisted(() => ({ fetch: vi.fn() }))
vi.mock('@utils/sanityClient', () => ({ sanityClient: { fetch } }))

beforeEach(() => fetch.mockReset())

describe.each(['es', 'en'] as const)('%s home hero', locale => {
  const messages = locale === 'en' ? en : es

  beforeEach(() => {
    vi.mocked(getLocale).mockResolvedValue(locale)
    vi.mocked(getTranslations).mockResolvedValue(
      createTranslator({ locale, messages })
    )
  })

  it('renders the latest localized published article', async () => {
    fetch.mockResolvedValue([
      {
        _id: 'post',
        title: 'A new journey',
        description: 'A travel story',
        country: 'Mexico',
        slug: { current: 'journey' },
        imgUrl: { asset: { url: 'https://cdn.sanity.io/images/test.jpg' } },
      },
    ])
    render(await HomeHero())
    expect(screen.getByRole('heading', { name: 'A new journey' })).toBeDefined()
    expect(screen.getByText('A travel story')).toBeDefined()
    expect(screen.getByText('Mexico')).toBeDefined()
    expect(
      screen
        .getByRole('link', { name: messages.readArticle })
        .getAttribute('href')
    ).toBe(`${locale === 'en' ? '/en' : ''}/journey`)
    expect(
      screen
        .getByRole('link', { name: messages.meetWriter })
        .getAttribute('href')
    ).toBe('#about-writer')
    const [query, params, options] = fetch.mock.lastCall!
    expect(query).toContain('language == $locale')
    expect(query).toContain(
      'order(defined(publishedAt) desc, publishedAt desc, _createdAt desc, _id asc)'
    )
    expect(params).toEqual({ locale })
    expect(options).toEqual({
      perspective: 'published',
      next: { revalidate: 60 },
    })
  })

  it.each(['empty', 'error'] as const)(
    'shows fallback content on %s',
    async state => {
      if (state === 'error')
        fetch.mockImplementation(() => {
          throw new Error('CMS unavailable')
        })
      else fetch.mockResolvedValue([])
      render(await HomeHero())
      fetch.mockReset()
      expect(
        screen.getByRole('heading', { name: messages.heroTitle })
      ).toBeDefined()
      expect(screen.getByText(messages.heroSubtitle)).toBeDefined()
      expect(
        screen.queryByRole('link', { name: messages.readArticle })
      ).toBeNull()
    }
  )

  it('handles an article without an image or slug', async () => {
    fetch.mockResolvedValue([
      {
        _id: 'post',
        title: 'A journey',
        description: 'Story',
      },
    ])
    render(await HomeHero())
    expect(screen.getByRole('heading', { name: 'A journey' })).toBeDefined()
    expect(screen.getByAltText('').getAttribute('src')).toContain('hero02.webp')
    expect(
      screen.queryByRole('link', { name: messages.readArticle })
    ).toBeNull()
  })
})

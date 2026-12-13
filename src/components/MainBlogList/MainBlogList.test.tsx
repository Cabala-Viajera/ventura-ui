import { render, screen, within } from '@testing-library/react'
import { createTranslator, NextIntlClientProvider } from 'next-intl'
import { getLocale, getTranslations } from 'next-intl/server'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import MainBlogList from './MainBlogList'
import en from '@/i18n/messages/en.json'
import es from '@/i18n/messages/es.json'

const { fetch } = vi.hoisted(() => ({ fetch: vi.fn() }))
vi.mock('@utils/sanityClient', () => ({ sanityClient: { fetch } }))

beforeEach(() => fetch.mockReset())

describe.each(['es', 'en'] as const)('%s home article list', locale => {
  const messages = locale === 'en' ? en : es
  beforeEach(() => {
    vi.mocked(getLocale).mockResolvedValue(locale)
    vi.mocked(getTranslations).mockResolvedValue(
      createTranslator({ locale, messages })
    )
  })

  async function showList() {
    render(
      <NextIntlClientProvider locale={locale} messages={messages}>
        {await MainBlogList()}
      </NextIntlClientProvider>
    )
  }

  it('shows the six articles after the featured article', async () => {
    fetch.mockResolvedValue(
      Array.from({ length: 8 }, (_, index) => ({
        _id: String(index),
        title: `Article ${index}`,
        description: 'A story',
        slug: { current: `article-${index}` },
        country: 'Mexico',
        publishedAt: '2026-10-14T12:00:00Z',
      }))
    )
    await showList()
    expect(screen.queryByText('Article 0')).toBeNull()
    expect(screen.queryByText('Article 7')).toBeNull()
    for (let index = 1; index <= 6; index++) {
      const heading = screen.getByRole('heading', { name: `Article ${index}` })
      expect(heading.closest('a')?.getAttribute('href')).toBe(
        `${locale === 'en' ? '/en' : ''}/article-${index}`
      )
    }
    expect(screen.getAllByText('Mexico')).toHaveLength(6)
    expect(
      screen.getAllByText(locale === 'en' ? 'Oct 14, 2026' : '14 oct 2026')
    ).toHaveLength(6)
    const [query, params, options] = fetch.mock.lastCall!
    expect(query).toContain(
      'order(defined(publishedAt) desc, publishedAt desc, _createdAt desc, _id asc)[0...7]'
    )
    expect(params).toEqual({ locale })
    expect(options.perspective).toBe('published')
    expect(
      screen
        .getByRole('link', { name: messages.viewArticles })
        .getAttribute('href')
    ).toBe(locale === 'en' ? '/en/articles' : '/articulos')
  })

  it.each([[[]], [[{ _id: 'hero', title: 'Hero' }]]])(
    'shows the empty state when no articles remain',
    async posts => {
      fetch.mockResolvedValue(posts)
      await showList()
      expect(screen.getByText(messages.empty)).toBeDefined()
    }
  )

  it('handles missing optional fields and a missing slug', async () => {
    fetch.mockResolvedValue([
      { _id: 'hero' },
      { _id: 'post', title: 'No slug', publishedAt: 'invalid' },
    ])
    await showList()
    const card = screen
      .getByRole('heading', { name: 'No slug' })
      .closest('article')!
    expect(within(card).queryByRole('link')).toBeNull()
    expect(card.querySelector('time')).toBeNull()
    expect(within(card).getByText(messages.notAvailable)).toBeDefined()
  })

  it('shows an error when the CMS fails', async () => {
    fetch.mockRejectedValue(new Error('unavailable'))
    const ui = await MainBlogList()
    fetch.mockReset()
    render(
      <NextIntlClientProvider locale={locale} messages={messages}>
        {ui}
      </NextIntlClientProvider>
    )
    expect(screen.getByText(messages.error)).toBeDefined()
  })
})

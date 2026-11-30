import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { NextIntlClientProvider } from 'next-intl'
import { LanguageSwitcher } from './LanguageSwitcher'
import en from '@/i18n/messages/en.json'
import es from '@/i18n/messages/es.json'
import type { Locale } from '@/i18n/routing'

const state = vi.hoisted(() => ({ pathname: '/', search: '', push: vi.fn() }))
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: state.push }),
  usePathname: () => state.pathname,
  useSearchParams: () => new URLSearchParams(state.search),
}))

function switcher(locale: Locale = 'es') {
  return render(
    <NextIntlClientProvider
      locale={locale}
      messages={locale === 'en' ? en : es}
    >
      <LanguageSwitcher />
    </NextIntlClientProvider>
  )
}

beforeEach(() => {
  state.pathname = '/'
  state.search = ''
  state.push.mockClear()
})

describe('language switcher', () => {
  it.each([
    ['es', '/', 'en', '/en'],
    ['es', '/articulos', 'en', '/en'],
    ['es', '/mexico', 'en', '/en'],
    ['es', '/privacidad', 'en', '/en'],
    ['en', '/en', 'es', '/'],
    ['en', '/en/articles', 'es', '/'],
    ['en', '/en/mexico-guide', 'es', '/'],
    ['en', '/en/privacy', 'es', '/'],
  ] as const)(
    'switches from %s at %s to the %s homepage',
    (locale, pathname, target, home) => {
      state.pathname = pathname
      state.search = 'q=Mexico&page=3'
      switcher(locale)
      const current = screen.getByRole('button', { pressed: true })
      expect(current.textContent).toBe(locale.toUpperCase())
      const alternate = screen.getByRole('button', { pressed: false })
      expect(alternate.textContent).toBe(target.toUpperCase())
      fireEvent.click(alternate)
      expect(state.push).toHaveBeenCalledExactlyOnceWith(home)
    }
  )

  it('keeps the current page when selecting the active language', () => {
    state.pathname = '/mexico'
    switcher()
    fireEvent.click(screen.getByRole('button', { name: 'ES', pressed: true }))
    expect(state.push).not.toHaveBeenCalled()
  })
})

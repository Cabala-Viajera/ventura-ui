import { render } from '@testing-library/react'
import { NextIntlClientProvider } from 'next-intl'
import { afterEach, describe, expect, it, vi } from 'vitest'
import en from '@/i18n/messages/en.json'
import es from '@/i18n/messages/es.json'
import Header from './Header'
import { ThemeProvider } from './ThemeToggle'

vi.mock('@/i18n/navigation', () => ({
  Link: ({ href, children, ...props }: React.ComponentProps<'a'>) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}))
vi.mock('../LanguageSwitcher/LanguageSwitcher', () => ({
  LanguageSwitcher: () => null,
}))
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn() }),
  usePathname: () => '/',
  useSearchParams: () => new URLSearchParams(),
}))

afterEach(() => vi.unstubAllEnvs())

describe('travel feature navigation', () => {
  it.each(['es', 'en'] as const)(
    'toggles each feature independently in %s',
    locale => {
      const flags = [
        'NEXT_PUBLIC_FEATURE_BACKPACKING_ROUTES',
        'NEXT_PUBLIC_FEATURE_MY_TRIPS',
        'NEXT_PUBLIC_FEATURE_PLAN_TRIP',
      ] as const
      const labels =
        locale === 'es'
          ? ['Rutas Mochileras', 'Mis Viajes', 'Planificar Viaje']
          : ['Backpacking Routes', 'My Trips', 'Plan a Trip']
      flags.forEach(flag => vi.stubEnv(flag, 'false'))

      const { container, rerender } = render(
        <NextIntlClientProvider
          locale={locale}
          messages={locale === 'en' ? en : es}
        >
          <ThemeProvider>
            <Header />
          </ThemeProvider>
        </NextIntlClientProvider>
      )
      const view = () => (
        <NextIntlClientProvider
          locale={locale}
          messages={locale === 'en' ? en : es}
        >
          <ThemeProvider>
            <Header />
          </ThemeProvider>
        </NextIntlClientProvider>
      )
      const counts = () =>
        labels.map(
          label =>
            [...container.querySelectorAll('a')].filter(
              link =>
                link.textContent === label ||
                link.getAttribute('aria-label') === label
            ).length
        )

      expect(counts()).toEqual([0, 0, 0])
      flags.forEach((flag, index) => {
        vi.stubEnv(flag, 'true')
        rerender(view())
        expect(counts()).toEqual(
          labels.map((_, i) => (i === index ? (i === 1 ? 2 : 1) : 0))
        )
        vi.stubEnv(flag, 'false')
      })
      expect(
        container.querySelector('img[src="/defaultProfile.webp"]')
      ).toBeNull()
    }
  )
})

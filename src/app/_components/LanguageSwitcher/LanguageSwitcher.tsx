'use client'

import { useRouter } from 'next/navigation'
import { useLocale, useTranslations } from 'next-intl'
import { staticPath } from '@/i18n/content-paths'
import { routing } from '@/i18n/routing'

export function LanguageSwitcher({
  onNavigate,
}: { onNavigate?: () => void } = {}) {
  const locale = useLocale()
  const router = useRouter()
  const t = useTranslations()

  return (
    <div
      role='group'
      aria-label={t('switchLanguage')}
      className='inline-flex shrink-0 rounded-full border border-outline-variant bg-surface-container-low p-0.5'
    >
      {routing.locales.map(language => (
        <button
          key={language}
          type='button'
          lang={language}
          aria-pressed={language === locale}
          onClick={() => {
            if (language === locale) return
            onNavigate?.()
            router.push(staticPath(language))
          }}
          className='min-h-9 min-w-9 cursor-pointer rounded-full px-gutter-xs text-label-md text-on-surface-variant uppercase transition-colors hover:text-on-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary aria-pressed:bg-primary aria-pressed:text-on-primary'
        >
          {language.toUpperCase()}
        </button>
      ))}
    </div>
  )
}

import { Link } from '@/i18n/navigation'
import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'

type TravelSection = 'backpackingRoutes' | 'myTrips' | 'planTrip'

export async function travelPlaceholderMetadata(
  section: TravelSection
): Promise<Metadata> {
  const t = await getTranslations('header')
  return { title: t(section), robots: { index: false } }
}

export async function TravelPlaceholder({
  section,
}: {
  section: TravelSection
}) {
  const t = await getTranslations()

  return (
    <main className='mx-auto max-w-editorial px-gutter-md py-section text-center sm:px-page-margin'>
      <h1>{t(`header.${section}`)}</h1>
      <p className='mt-gutter-sm text-on-surface-variant'>
        {t('header.comingSoon')}
      </p>
      <Link
        href='/'
        className='mt-gutter-lg inline-flex min-h-11 items-center rounded-full bg-primary px-gutter-lg text-label-lg text-on-primary transition-colors hover:bg-primary-container hover:text-on-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'
      >
        {t('backHome')}
      </Link>
    </main>
  )
}

import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { JSX } from 'react'
import { faLocationDot } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

export default function AboutMe(): JSX.Element {
  const t = useTranslations()

  return (
    <section
      id='about-writer'
      className='border-t border-outline-variant bg-surface-container-low'
    >
      <div className='mx-auto max-w-editorial px-page-margin py-gutter-xl md:py-section'>
        <div className='grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12'>
          <figure className='relative aspect-3/4 overflow-hidden rounded-md border border-outline-variant bg-surface-container lg:col-span-4'>
            <Image
              src='/defaultProfile.webp'
              alt={t('aboutAlt')}
              fill
              sizes='(min-width: 1200px) 373px, (min-width: 1024px) 32vw, 100vw'
              className='object-cover'
            />
          </figure>
          <div className='flex flex-col gap-gutter-lg lg:col-span-8'>
            <div className='flex flex-col gap-gutter-xs'>
              <span className='font-mono text-mono-sm uppercase text-secondary'>
                {t('about')}
              </span>
              <h2 className='font-serif text-headline-lg-mobile text-on-surface md:text-headline-lg'>
                Claudio
              </h2>
              <p className='font-sans text-title-md text-on-surface-variant'>
                {t('aboutDescriptor')}
              </p>
            </div>
            <div className='flex max-w-prose flex-col gap-gutter-md'>
              <p className='font-sans text-body-lg text-pretty text-on-surface'>
                {t('aboutBio')}
              </p>
              <p className='font-sans text-body-md text-pretty text-on-surface-variant'>
                {t('aboutStory')}
              </p>
              <p className='font-sans text-body-md text-pretty text-on-surface-variant italic'>
                {t('aboutGoal')}
              </p>
            </div>
            <dl className='grid max-w-lg grid-cols-3 gap-gutter-md border-y border-outline-variant py-gutter-md md:gap-gutter-lg'>
              {[
                { value: '20', label: t('aboutCities') },
                { value: '16', label: t('aboutAirports') },
                { value: '8', label: t('aboutCountries') },
              ].map(stat => (
                <div key={stat.label} className='flex flex-col gap-gutter-xs'>
                  <dt className='order-2 font-mono text-mono-sm uppercase text-on-surface-variant'>
                    {stat.label}
                  </dt>
                  <dd className='font-serif text-headline-sm tabular-nums text-secondary md:text-headline-md'>
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
            <div className='flex flex-wrap items-center gap-gutter-md'>
              <a
                href='#latest-articles'
                className='inline-flex items-center justify-center rounded-full bg-primary px-gutter-lg py-3 font-sans text-label-lg text-on-primary transition-colors hover:bg-primary-container hover:text-on-primary-container focus-visible:outline-2 focus-visible:outline-offset-2'
              >
                {t('aboutReadArticles')}
              </a>
              <span className='inline-flex items-center gap-gutter-xs rounded-full border border-outline-variant bg-surface-container-lowest px-gutter-md py-2 font-sans text-label-md text-on-surface-variant'>
                <FontAwesomeIcon
                  icon={faLocationDot}
                  aria-hidden='true'
                  className='text-secondary'
                />
                {t('aboutLocation')}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

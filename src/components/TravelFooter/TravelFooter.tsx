import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSuitcaseRolling } from '@fortawesome/free-solid-svg-icons'
import { NewsletterForm } from '../NewsletterForm'
import {
  FOOTER_SOCIALS,
  type TravelFooterSection,
  type TravelFooterSocial,
} from './data'

export interface TravelFooterProps {
  brandName?: string
  tagline?: string
  copyrightText?: string
  sections?: TravelFooterSection[]
  socialLinks?: TravelFooterSocial[]
}

const focusStyle =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary'

export default function TravelFooter({
  brandName = 'Cábala Viajera',
  tagline,
  copyrightText,
  socialLinks = FOOTER_SOCIALS,
}: TravelFooterProps) {
  const t = useTranslations()
  const navigation = [
    { hash: 'hero', label: t('footerFeatured') },
    { hash: 'latest-articles', label: t('latest') },
    { hash: 'about-writer', label: t('footerAbout') },
  ]

  return (
    <footer className='border-t border-outline-variant bg-surface text-on-surface'>
      <div className='mx-auto flex max-w-editorial flex-col gap-gutter-xl px-page-margin py-gutter-xl'>
        <div className='grid items-start gap-gutter-xl border-b border-outline-variant pb-gutter-xl lg:grid-cols-12'>
          <section
            aria-label={brandName}
            className='flex flex-col gap-gutter-md lg:col-span-5'
          >
            <Link
              href='/'
              className={`inline-flex w-fit items-center gap-gutter-sm rounded-sm ${focusStyle}`}
            >
              <FontAwesomeIcon
                icon={faSuitcaseRolling}
                aria-hidden='true'
                className='size-6 text-secondary'
              />
              <span className='font-serif text-headline-sm'>{brandName}</span>
            </Link>
            <p className='max-w-sm text-body-md text-pretty text-on-surface-variant'>
              {tagline ?? t('tagline')}
            </p>
            <ul
              aria-label={t('social')}
              className='flex flex-wrap items-center gap-gutter-sm pt-gutter-xs'
            >
              {socialLinks.map(({ label, icon, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target='_blank'
                    rel='noopener noreferrer'
                    aria-label={t('newTab', { label })}
                    className={`flex size-11 items-center justify-center rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface transition-colors hover:border-primary hover:text-secondary motion-reduce:transition-none ${focusStyle}`}
                  >
                    <FontAwesomeIcon
                      icon={icon}
                      aria-hidden='true'
                      className='size-4'
                    />
                  </a>
                </li>
              ))}
            </ul>
          </section>
          <div className='lg:col-span-7'>
            <NewsletterForm />
          </div>
        </div>
        <div className='flex flex-col items-center justify-between gap-gutter-md sm:flex-row'>
          <div className='flex flex-wrap items-center justify-center gap-gutter-sm'>
            <span className='font-serif text-title-md'>{brandName}</span>
            <p className='font-mono text-mono-sm text-on-surface-variant'>
              {copyrightText ?? t('copyright')}
            </p>
          </div>
          <nav
            aria-label={t('footerNavigation')}
            className='flex flex-wrap items-center justify-center gap-gutter-lg'
          >
            {navigation.map(({ hash, label }) => (
              <Link
                key={hash}
                href={{ pathname: '/', hash }}
                className={`rounded-sm text-body-sm text-on-surface-variant transition-colors hover:text-secondary motion-reduce:transition-none ${focusStyle}`}
              >
                {label}
              </Link>
            ))}
            <Link
              href='/privacidad'
              className={`rounded-sm text-body-sm text-secondary underline underline-offset-4 transition-colors hover:text-on-surface motion-reduce:transition-none ${focusStyle}`}
            >
              {t('privacy')}
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}

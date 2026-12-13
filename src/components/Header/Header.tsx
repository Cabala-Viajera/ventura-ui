'use client'

import { faBars, faXmark } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Link } from '@/i18n/navigation'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { useId, useRef, useState } from 'react'
import { featureFlags } from '@/utils/featureFlags'
import { LanguageSwitcher } from '../LanguageSwitcher/LanguageSwitcher'
import { ThemeToggle } from './ThemeToggle'

const destinations = [
  { href: '/articulos', label: 'guides', enabled: () => true },
  {
    href: '/rutas-mochileras',
    label: 'backpackingRoutes',
    enabled: featureFlags.backpackingRoutes,
  },
  { href: '/mis-viajes', label: 'myTrips', enabled: featureFlags.myTrips },
] as const

const focusOutline =
  'focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-surface'

const Header = () => {
  const t = useTranslations('header')
  const [menuOpen, setMenuOpen] = useState(false)
  const menuId = useId()
  const menuButton = useRef<HTMLButtonElement>(null)

  function closeMenu() {
    if (!menuOpen) return
    setMenuOpen(false)
    menuButton.current?.focus()
  }

  return (
    <header
      className='border-b border-outline-variant bg-surface text-on-surface'
      onKeyDown={event => {
        if (event.key === 'Escape' && menuOpen) {
          event.stopPropagation()
          closeMenu()
        }
      }}
    >
      <div className='mx-auto flex max-w-editorial flex-wrap items-center justify-between gap-gutter-sm px-gutter-md py-gutter-sm sm:px-page-margin lg:flex-nowrap lg:gap-gutter-md lg:py-gutter-md'>
        <Link
          href='/'
          onNavigate={() => setMenuOpen(false)}
          className={`inline-flex min-h-11 w-fit items-center gap-gutter-sm rounded-sm font-serif text-headline-sm whitespace-nowrap transition-colors hover:text-secondary ${focusOutline}`}
        >
          <Image
            src='/assets/logo_cabala_noletters-removebg.png'
            alt=''
            width={32}
            height={32}
            className='size-8 shrink-0 rounded-sm'
          />
          Cabala Viajera
        </Link>

        <button
          ref={menuButton}
          type='button'
          aria-label={t('menu')}
          aria-expanded={menuOpen}
          aria-controls={menuId}
          onClick={() => setMenuOpen(open => !open)}
          className={`inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-outline-variant bg-surface-container-lowest transition-colors hover:bg-surface-container-low lg:hidden ${focusOutline}`}
        >
          <FontAwesomeIcon
            icon={menuOpen ? faXmark : faBars}
            aria-hidden='true'
          />
        </button>

        <div
          id={menuId}
          className={`${menuOpen ? 'flex' : 'hidden'} w-full flex-col gap-gutter-sm border-t border-outline-variant pt-gutter-sm lg:contents`}
        >
          <nav aria-label={t('navigation')}>
            <ul className='flex flex-col lg:flex-row lg:items-center lg:gap-gutter-lg'>
              {destinations
                .filter(({ enabled }) => enabled())
                .map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      onNavigate={closeMenu}
                      className={`flex min-h-11 items-center rounded-sm px-gutter-sm text-label-lg text-on-surface-variant transition-colors hover:text-secondary lg:whitespace-nowrap lg:px-0 ${focusOutline}`}
                    >
                      {t(label)}
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>

          <div className='flex flex-wrap items-center gap-gutter-sm lg:flex-nowrap'>
            <LanguageSwitcher onNavigate={closeMenu} />
            <ThemeToggle />
            {featureFlags.myTrips() && (
              <Link
                href='/mis-viajes'
                aria-label={t('myTrips')}
                onNavigate={closeMenu}
                className={`group inline-flex size-11 items-center justify-center rounded-full ${focusOutline}`}
              >
                <span className='relative size-9 overflow-hidden rounded-full border border-outline-variant transition-colors group-hover:border-primary'>
                  <Image
                    src='/defaultProfile.webp'
                    alt=''
                    width={90}
                    height={90}
                    className='absolute top-1/2 left-1/2 size-[250%] max-w-none translate-x-[-36%] -translate-y-1/2'
                  />
                </span>
              </Link>
            )}
            {featureFlags.planTrip() && (
              <div className='w-full lg:w-auto'>
                <Link
                  href='/planificar-viaje'
                  onNavigate={closeMenu}
                  className={`inline-flex min-h-11 w-44 items-center justify-center rounded-full bg-primary px-gutter-md text-center text-label-lg text-on-primary transition-colors hover:bg-primary-container hover:text-on-primary-container sm:px-gutter-lg lg:w-auto lg:whitespace-nowrap ${focusOutline}`}
                >
                  {t('planTrip')}
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header

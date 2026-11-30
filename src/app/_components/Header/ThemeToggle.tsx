'use client'

import { faMoon, faSun } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Provider, useAtom, useStore } from 'jotai'
import { atomWithStorage } from 'jotai/utils'
import { useTranslations } from 'next-intl'
import { useEffect, type ReactNode } from 'react'
import { themeStorageKey } from '@/app/_utils/theme'

type Theme = 'light' | 'dark'

const themeAtom = atomWithStorage<Theme>(themeStorageKey, 'light', {
  getItem(key, initialValue) {
    try {
      const value = window.localStorage.getItem(key)
      return value === 'dark' || value === 'light' ? value : initialValue
    } catch {
      return initialValue
    }
  },
  setItem(key, value) {
    try {
      window.localStorage.setItem(key, value)
    } catch {
      // The atom still holds the current preference when storage is blocked.
    }
  },
  removeItem(key) {
    try {
      window.localStorage.removeItem(key)
    } catch {
      // Storage can be unavailable in restricted browser contexts.
    }
  },
})

export function ThemeProvider({ children }: { children: ReactNode }) {
  return <Provider>{children}</Provider>
}

export function ThemeToggle() {
  const t = useTranslations('header')
  const store = useStore()
  const [theme, setTheme] = useAtom(themeAtom)

  useEffect(() => {
    const applyTheme = () => {
      document.documentElement.dataset.theme = store.get(themeAtom)
    }
    const unsubscribe = store.sub(themeAtom, applyTheme)
    applyTheme()
    return unsubscribe
  }, [store])

  return (
    <button
      type='button'
      aria-label={t('darkMode')}
      aria-pressed={theme === 'dark'}
      onClick={() =>
        setTheme(current => (current === 'light' ? 'dark' : 'light'))
      }
      className='inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface transition-colors hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'
    >
      <span aria-hidden='true' className='dark:hidden'>
        <FontAwesomeIcon icon={faMoon} />
      </span>
      <span aria-hidden='true' className='hidden dark:inline-flex'>
        <FontAwesomeIcon icon={faSun} />
      </span>
    </button>
  )
}

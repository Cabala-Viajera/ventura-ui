import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { themeStorageKey } from '@/app/_utils/theme'
import { ThemeProvider, ThemeToggle } from './ThemeToggle'

function renderToggle() {
  return render(
    <ThemeProvider>
      <ThemeToggle />
    </ThemeProvider>
  )
}

afterEach(() => {
  vi.restoreAllMocks()
  localStorage.removeItem(themeStorageKey)
  delete document.documentElement.dataset.theme
})

describe('theme toggle', () => {
  it('starts in light mode and persists both theme choices', () => {
    renderToggle()
    const toggle = screen.getByRole('button', {
      name: 'Modo oscuro',
      pressed: false,
    })
    expect(document.documentElement.dataset.theme).toBe('light')

    fireEvent.click(toggle)
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(localStorage.getItem(themeStorageKey)).toBe('dark')
    expect(toggle.getAttribute('aria-pressed')).toBe('true')

    fireEvent.click(toggle)
    expect(document.documentElement.dataset.theme).toBe('light')
    expect(localStorage.getItem(themeStorageKey)).toBe('light')
    expect(toggle.getAttribute('aria-pressed')).toBe('false')
  })

  it('restores a saved choice when the header mounts', () => {
    localStorage.setItem(themeStorageKey, 'dark')
    renderToggle()

    expect(screen.getByRole('button', { pressed: true })).toBeTruthy()
    expect(document.documentElement.dataset.theme).toBe('dark')
  })

  it('toggles the theme when local storage is blocked', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('Storage is blocked')
    })
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Storage is blocked')
    })
    renderToggle()

    fireEvent.click(screen.getByRole('button', { pressed: false }))
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(screen.getByRole('button', { pressed: true })).toBeTruthy()
  })
})

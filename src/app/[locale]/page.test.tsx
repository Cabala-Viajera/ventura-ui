import { expect, test, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from './page'

vi.mock('@components', async () => ({
  MainBlogList: () => <div data-testid='main-blog-list' />,
  AboutMe: () => null,
}))

vi.mock('@/app/_components/HomeHero/HomeHero', () => ({
  default: () => <h1>Featured article</h1>,
}))

test('Page renders the featured hero', async () => {
  render(await Page())
  expect(screen.getByText('Featured article')).toBeDefined()
})

import { Suspense } from 'react'
import { AboutMe, MainBlogList } from '@components'
import HomeHero from '@/app/_components/HomeHero/HomeHero'
import { MainBlogListSkeleton } from '@skeletons'

export default async function Page() {
  return (
    <>
      <HomeHero />
      <Suspense fallback={<MainBlogListSkeleton variant='home' />}>
        <MainBlogList />
      </Suspense>
      <AboutMe />
    </>
  )
}

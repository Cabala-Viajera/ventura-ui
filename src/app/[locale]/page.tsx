import { Suspense } from 'react'
import { AboutMe, MainBlogList } from '@components'
import HomeHero from '@/app/_components/HomeHero/HomeHero'
import { MainBlogListSkeleton } from '@skeletons'

export default async function Page() {
  return (
    <>
      <HomeHero />
      <section className='mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-10'>
        <Suspense fallback={<MainBlogListSkeleton />}>
          <MainBlogList />
        </Suspense>
      </section>
      <AboutMe />
    </>
  )
}

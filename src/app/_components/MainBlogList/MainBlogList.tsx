import { getLocale, getTranslations } from 'next-intl/server'
import { postPath, staticPath } from '@/i18n/content'
import Error from '@/app/_components/Error/Error'
import { getHomePosts } from '@/app/_utils/homePosts'
import Image from 'next/image'
import Link from 'next/link'
import type { Post } from '@/app/_models/Post'

export default async function MainBlogList() {
  const [locale, t] = await Promise.all([getLocale(), getTranslations()])
  let posts: Post[]

  try {
    posts = (await getHomePosts(locale)).slice(1, 7)
  } catch {
    return <Error />
  }

  return (
    <section id='latest-articles' className='bg-surface'>
      <div className='mx-auto flex max-w-editorial flex-col gap-gutter-xl px-page-margin py-gutter-xl md:py-section'>
        <div className='flex flex-col justify-between gap-gutter-md border-b border-outline-variant pb-gutter-lg md:flex-row md:items-end'>
          <h2 className='font-serif text-headline-lg-mobile text-on-surface md:text-headline-lg'>
            {t('latest')}
          </h2>
          <p className='max-w-md font-sans text-body-md text-pretty text-on-surface-variant'>
            {t('siteDescription')}
          </p>
        </div>
        {posts.length > 0 ? (
          <div className='grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-2 lg:grid-cols-3'>
            {posts.map(post => {
              const date = post.publishedAt ? new Date(post.publishedAt) : null
              const validDate = date && !Number.isNaN(date.getTime())
              const content = (
                <>
                  <div className='relative aspect-[3/2] w-full overflow-hidden bg-surface-container'>
                    <Image
                      src={
                        post.imgUrl?.asset?.url || '/assets/post/corea_post.jpg'
                      }
                      alt={post.imgUrl?.asset?.url ? post.title || '' : ''}
                      fill
                      sizes='(min-width: 1024px) 384px, (min-width: 768px) 50vw, 100vw'
                      className='object-cover transition-transform duration-media-hover ease-media-hover motion-reduce:transition-none group-hover:scale-105 motion-reduce:group-hover:scale-100'
                    />
                  </div>
                  <div className='flex flex-1 flex-col justify-between gap-gutter-md p-gutter-lg'>
                    <div className='flex flex-col gap-gutter-sm'>
                      {post.country && (
                        <span className='font-mono text-mono-sm uppercase text-secondary'>
                          {post.country}
                        </span>
                      )}
                      <h3 className='font-serif text-headline-sm text-balance text-on-surface transition-colors group-hover:text-secondary'>
                        {post.title || t('untitled')}
                      </h3>
                      <p className='font-sans text-body-md text-pretty text-on-surface-variant'>
                        {post.description || t('notAvailable')}
                      </p>
                    </div>
                    {(validDate || post.slug?.current) && (
                      <div className='flex items-center justify-between gap-gutter-sm border-t border-outline-variant pt-gutter-sm'>
                        {validDate && (
                          <time
                            dateTime={post.publishedAt}
                            className='text-on-surface-variant'
                          >
                            {new Intl.DateTimeFormat(locale, {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric',
                              timeZone: 'UTC',
                            }).format(date)}
                          </time>
                        )}
                        {post.slug?.current && (
                          <span className='ml-auto font-sans text-label-lg text-secondary'>
                            {t('readArticle')} <span aria-hidden='true'>→</span>
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </>
              )
              const cardClass =
                'group flex h-full min-w-0 flex-col overflow-hidden rounded-md border border-outline-variant bg-surface-container-lowest'
              return post.slug?.current ? (
                <Link
                  key={post._id}
                  href={postPath(locale, post.slug.current)}
                  className={`${cardClass} transition-shadow hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transform-none motion-reduce:transition-none`}
                >
                  {content}
                </Link>
              ) : (
                <article key={post._id} className={cardClass}>
                  {content}
                </article>
              )
            })}
          </div>
        ) : (
          <div className='flex flex-col items-center justify-center gap-gutter-lg text-center'>
            <Image
              src='/assets/not-found.png'
              alt={t('noPosts')}
              width={400}
              height={400}
              className='h-auto w-full max-w-[400px]'
            />
            <p className='font-serif text-headline-md text-on-surface'>
              {t('empty')}
            </p>
          </div>
        )}
        <div className='text-center'>
          <Link
            href={staticPath(locale, 'articles')}
            className='inline-flex items-center rounded-full border border-outline-variant px-gutter-lg py-3 font-sans text-label-lg text-on-surface transition-colors hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2'
          >
            {t('viewArticles')}{' '}
            <span className='ml-gutter-sm' aria-hidden='true'>
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}

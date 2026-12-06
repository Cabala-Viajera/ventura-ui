import Image from 'next/image'
import Link from 'next/link'
import { getLocale, getTranslations } from 'next-intl/server'
import { languageFilter, postPath } from '@/i18n/content'
import type { Post } from '@/app/_models/Post'
import { sanityClient } from '@utils/sanityClient'

const FEATURED_POST_QUERY = `*[_type == "post" && ${languageFilter}] | order(defined(publishedAt) desc, publishedAt desc, _createdAt desc, _id asc)[0]{ _id, title, description, country, slug{current}, imgUrl{ asset->{ url } } }`

export default async function HomeHero() {
  const [locale, t] = await Promise.all([getLocale(), getTranslations()])
  let post: Post | null = null

  try {
    post = await sanityClient.fetch<Post | null>(
      FEATURED_POST_QUERY,
      { locale },
      { perspective: 'published', next: { revalidate: 60 } }
    )
  } catch {
    // Keep the homepage usable when the CMS is unavailable.
  }

  const title = post?.title || t('heroTitle')
  const imageUrl = post?.imgUrl?.asset?.url

  return (
    <section id='hero' className='border-b border-outline-variant bg-surface'>
      <div className='mx-auto max-w-editorial px-page-margin py-gutter-xl md:py-section'>
        <div className='grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12'>
          <div className='flex flex-col gap-gutter-lg lg:col-span-5'>
            {post?.country && (
              <span className='w-fit rounded-full bg-secondary-container px-gutter-md py-1.5 font-mono text-mono-sm uppercase text-on-secondary-container'>
                {post.country}
              </span>
            )}
            <h1 className='font-serif text-display-lg-mobile text-on-surface text-balance md:text-display-lg'>
              {title}
            </h1>
            <p className='max-w-prose font-sans text-body-lg text-on-surface-variant text-pretty'>
              {post?.description || t('heroSubtitle')}
            </p>
            <div className='flex flex-wrap items-center gap-gutter-md pt-gutter-xs'>
              {post?.slug?.current && (
                <Link
                  href={postPath(locale, post.slug.current)}
                  className='inline-flex items-center justify-center rounded-full bg-primary px-gutter-lg py-3 font-sans text-label-lg text-on-primary transition-colors hover:bg-primary-container hover:text-on-primary-container focus-visible:outline-2 focus-visible:outline-offset-2'
                >
                  {t('readArticle')}
                </Link>
              )}
              <a
                href='#about-writer'
                className='inline-flex items-center justify-center rounded-full border border-outline-variant bg-surface-container-lowest px-gutter-lg py-3 font-sans text-label-lg text-on-surface transition-colors hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2'
              >
                {t('meetWriter')}
              </a>
            </div>
          </div>
          <figure className='relative aspect-video overflow-hidden rounded-md border border-outline-variant bg-surface-container lg:col-span-7'>
            <Image
              src={imageUrl || '/assets/hero02.webp'}
              alt={imageUrl ? title : ''}
              fill
              sizes='(min-width: 1024px) 58vw, 100vw'
              className='object-cover'
              priority
            />
          </figure>
        </div>
      </div>
    </section>
  )
}

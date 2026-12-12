import { getLocale, getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { getPost, postPath, postAlternates, staticPath } from '@/i18n/content'
import type { Metadata } from 'next'
import { Error, ShareButtons } from '@components'
import Image from 'next/image'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeftLong } from '@fortawesome/free-solid-svg-icons'
import Link from 'next/link'
import { PortableText } from '@portabletext/react'
import type { PortableTextComponents } from '@portabletext/react'
import { PortableTextImage } from '@/components/Sanity/SanityComponents'
import { PortableTextAlert } from '@/components/PortableTextAlert'
import { SITE_URL } from '@/utils/constants'

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> => {
  const { slug } = await params
  const locale = await getLocale()
  const t = await getTranslations()
  let post
  try {
    post = await getPost(locale, slug)
  } catch {
    return { title: t('error') }
  }

  if (!post) {
    return { title: t('postMissing'), robots: { index: false } }
  }

  const image = post.imgUrl?.asset?.url || post.thumbnailImgUrl?.asset?.url

  return {
    title: post.title,
    description: post.description,
    alternates: postAlternates(post, locale, slug),
    openGraph: {
      title: post.title,
      description: post.description,
      url: `${SITE_URL}${postPath(locale, slug)}`,
      type: 'article',
      locale: locale === 'es' ? 'es_MX' : 'en_US',
      images: image ? [{ url: image }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: image ? [image] : undefined,
    },
  }
}

const PostPage = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params
  const locale = await getLocale()
  const t = await getTranslations()
  let post
  try {
    post = await getPost(locale, slug)
  } catch {
    return <Error />
  }

  if (!post || !post._id) notFound()

  const ptComponents: Partial<PortableTextComponents> = {
    types: {
      image: PortableTextImage,
      alert: PortableTextAlert,
    },
    block: {
      normal: ({ children }) => <p className='mb-gutter-lg'>{children}</p>,
      h1: ({ children }) => (
        <h1 className='mt-gutter-xl mb-gutter-md font-serif text-headline-lg-mobile text-on-surface md:text-headline-lg'>
          {children}
        </h1>
      ),
      h2: ({ children }) => (
        <h2 className='mt-gutter-xl mb-gutter-md font-serif text-headline-md text-on-surface'>
          {children}
        </h2>
      ),
      h3: ({ children }) => (
        <h3 className='mt-gutter-lg mb-gutter-sm font-serif text-headline-sm text-on-surface'>
          {children}
        </h3>
      ),
    },
    list: {
      bullet: ({ children }) => (
        <ul className='mb-5 list-disc pl-6'>{children}</ul>
      ),
      number: ({ children }) => (
        <ol className='mb-5 list-decimal pl-6'>{children}</ol>
      ),
    },
    listItem: {
      bullet: ({ children }) => <li className='my-2'>{children}</li>,
      number: ({ children }) => <li className='my-2'>{children}</li>,
    },
  }

  const image = post.thumbnailImgUrl?.asset?.url || post.imgUrl?.asset?.url
  const date = post.publishedAt ? new Date(post.publishedAt) : null
  const validDate = date && !Number.isNaN(date.getTime())

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    inLanguage: locale,
    headline: post.title,
    description: post.description,
    image: post.imgUrl?.asset?.url || post.thumbnailImgUrl?.asset?.url,
    mainEntityOfPage: `${SITE_URL}${postPath(locale, slug)}`,
  }

  return (
    <>
      <script
        type='application/ld+json'
        // Escape '<' so CMS content cannot terminate the HTML script element.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <article className='mx-auto flex max-w-editorial flex-col gap-gutter-xl px-page-margin py-gutter-xl md:py-section'>
        <header className='mx-auto flex w-full max-w-190 flex-col gap-gutter-md'>
          <Link
            href={staticPath(locale)}
            className='inline-flex w-fit items-center gap-gutter-sm font-sans text-label-lg text-secondary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2'
          >
            <FontAwesomeIcon icon={faArrowLeftLong} aria-hidden='true' />
            {t('home')}
          </Link>
          {(post.country || validDate) && (
            <div className='flex flex-wrap items-center gap-gutter-sm font-mono text-mono-sm'>
              {post.country && (
                <span className='rounded-full bg-secondary-container px-gutter-md py-1 text-on-secondary-container uppercase'>
                  {post.country}
                </span>
              )}
              {validDate && (
                <time
                  dateTime={post.publishedAt}
                  className='text-on-surface-variant tabular-nums'
                >
                  {new Intl.DateTimeFormat(locale, {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                    timeZone: 'UTC',
                  }).format(date)}
                </time>
              )}
            </div>
          )}
          <h1 className='font-serif text-display-lg-mobile text-balance text-on-surface md:text-display-lg'>
            {post.title}
          </h1>
          <p className='font-sans text-body-lg text-pretty text-on-surface-variant'>
            {post.description}
          </p>
          <ShareButtons
            title={post.title}
            url={`${SITE_URL}${postPath(locale, slug)}`}
          />
        </header>
        {image && (
          <figure className='relative mx-auto aspect-video w-full max-w-240 overflow-hidden rounded-md border border-outline-variant bg-surface-container'>
            <Image
              src={image}
              alt={post.title}
              fill
              sizes='(min-width: 960px) 960px, 100vw'
              className='object-cover'
            />
          </figure>
        )}
        <div className='mx-auto w-full max-w-190 min-w-0 wrap-anywhere font-sans text-body-md text-on-surface-variant sm:text-body-lg'>
          {Array.isArray(post.content) ? (
            <PortableText value={post.content} components={ptComponents} />
          ) : (
            <div>{t('unavailable')}</div>
          )}
        </div>
      </article>
    </>
  )
}

export default PostPage

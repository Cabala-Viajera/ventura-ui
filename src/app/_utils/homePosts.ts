import { cache } from 'react'
import { languageFilter } from '@/i18n/content'
import type { Post } from '@/app/_models/Post'
import { sanityClient } from '@utils/sanityClient'

const HOME_POSTS_QUERY = `*[_type == "post" && ${languageFilter}] | order(defined(publishedAt) desc, publishedAt desc, _createdAt desc, _id asc)[0...7]{ _id, title, description, country, publishedAt, slug{current}, imgUrl{ asset->{ url } } }`

export const getHomePosts = cache(async (locale: string): Promise<Post[]> => {
  const posts = await sanityClient.fetch<Post[]>(
    HOME_POSTS_QUERY,
    { locale },
    { perspective: 'published', next: { revalidate: 60 } }
  )
  return Array.isArray(posts) ? posts : []
})

export interface PostCover {
  slot: string
  src: string | null
  alt: string
}

export interface Post {
  id: string
  slug: string
  title: string
  excerpt: string
  author: string
  category: string
  publishedAt: string
  cover?: PostCover | null
  content: unknown[]
}

export const posts: Post[] = []

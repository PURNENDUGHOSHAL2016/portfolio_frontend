export interface Blog {
  _id: string
  title: string
  slug: string
  excerpt: string
  content: string
  featuredImage: string
  tags: string[]
  status: "draft" | "published"
  views?: number
  readingTime?: number
  seoTitle?: string
  seoDescription?: string
  createdAt: string
  updatedAt: string
}

export type BlogListItem = {
  _id: string
  title: string
  slug: string
  excerpt: string
  featuredImage: string
  tags: string[]
  readingTime?: number
  createdAt: string
}

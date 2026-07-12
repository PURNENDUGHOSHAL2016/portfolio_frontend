export interface Project {
  _id: string
  title: string
  slug: string
  description: string
  image: string
  githubUrl?: string
  liveUrl?: string
  technologies: string[]
  views?: number
  featured: boolean
  features?: string[]
  challenges?: string[]
  solutions?: string[]
  gallery?: string[]
  metrics?: { label: string; value: string }[]
  createdAt: string
  updatedAt: string
}

export type ProjectListItem = Pick<
  Project,
  "_id" | "title" | "slug" | "description" | "image" | "technologies" | "liveUrl" | "githubUrl" | "featured"
>

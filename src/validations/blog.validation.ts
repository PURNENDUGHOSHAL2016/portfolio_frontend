import { z } from "zod"

export const blogSchema = z.object({
  title: z
    .string()
    .min(3, "Title must be at least 3 characters")
    .max(200, "Title cannot exceed 200 characters"),
  slug: z.string().min(3, "Slug is required"),
  excerpt: z
    .string()
    .min(20, "Excerpt must be at least 20 characters")
    .max(500, "Excerpt cannot exceed 500 characters"),
  content: z.string().min(50, "Content must be at least 50 characters"),
  featuredImage: z.string().optional(),
  tags: z.array(z.string()).default([]),
  status: z.enum(["draft", "published"]),
  seoTitle: z
    .string()
    .min(3, "SEO title is required")
    .max(200, "SEO title cannot exceed 200 characters"),
  seoDescription: z
    .string()
    .min(10, "SEO description is required")
    .max(300, "SEO description cannot exceed 300 characters"),
})

export type BlogFormData = z.infer<typeof blogSchema>

import { z } from "zod"

export const projectSchema = z.object({
  title: z.string().min(3, "Title is required"),
  slug: z.string().min(3, "Slug is required"),
  description: z.string().min(10, "Description is required"),
  githubUrl: z.string().url("Invalid Github URL"),
  liveUrl: z.string().url("Invalid Live URL"),
  image: z.string().optional(),
  technologies: z.array(z.string()),
  featured: z.boolean(),
})

export type ProjectFormData = z.infer<typeof projectSchema>

import { useEffect, useState } from "react"
import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { blogSchema, type BlogFormData } from "@/validations/blog.validation"
import { slugify } from "@/utils/slugify"
import { ImageUpload } from "@/components/common/ImageUpload"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RichTextEditor } from "../common/RichTextEditor"

interface BlogFormProps {
  defaultValues?: Partial<BlogFormData>
  onSubmit: (data: BlogFormData) => void
  isLoading?: boolean
}

export const BlogForm = ({
  defaultValues,
  onSubmit,
  isLoading = false,
}: BlogFormProps) => {
  const form = useForm<BlogFormData>({
    resolver: zodResolver(blogSchema) as any,
    defaultValues,
  })

  const {
    register,
    control,
    watch,
    setValue,
    handleSubmit,
    reset,
    formState: { errors },
  } = form

  const title = watch("title")

  const [slugEdited, setSlugEdited] = useState(false)

  const slugField = register("slug")

  useEffect(() => {
    if (title && !slugEdited) {
      setValue("slug", slugify(title))
    }
  }, [title, slugEdited, setValue])

  useEffect(() => {
    if (defaultValues) {
      reset(defaultValues)
    } else {
      reset()
    }

    setSlugEdited(false)
  }, [defaultValues, reset])

  return (
    <Card>
      <CardHeader>
        <CardTitle>Blog Form</CardTitle>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>

            <Input
              id="title"
              placeholder="Enter blog title"
              {...register("title")}
            />

            {errors.title && (
              <p className="text-sm text-red-500">{errors.title.message}</p>
            )}
          </div>

          {/* Slug */}
          <div className="space-y-2">
            <Label htmlFor="slug">Slug</Label>

            <Input
              id="slug"
              {...slugField}
              onChange={(event) => {
                slugField.onChange(event)

                setSlugEdited(true)

                setValue("slug", event.target.value)
              }}
            />

            {errors.slug && (
              <p className="text-sm text-red-500">{errors.slug.message}</p>
            )}
          </div>

          {/* Excerpt */}
          <div className="space-y-2">
            <Label htmlFor="excerpt">Excerpt</Label>

            <Textarea
              id="excerpt"
              placeholder="Short summary of your blog..."
              {...register("excerpt")}
            />

            {errors.excerpt && (
              <p className="text-sm text-red-500">{errors.excerpt.message}</p>
            )}
          </div>

          {/* Content */}
          <div className="space-y-2">
            <Label htmlFor="content">Content</Label>

            <Controller
              control={control}
              name="content"
              render={({ field }) => (
                <RichTextEditor value={field.value} onChange={field.onChange} />
              )}
            />

            {errors.content && (
              <p className="text-sm text-red-500">{errors.content.message}</p>
            )}
          </div>

          {/* Featured Image */}
          <div className="space-y-2">
            <Label>Featured Image</Label>

            <Controller
              control={control}
              name="featuredImage"
              render={({ field }) => (
                <ImageUpload value={field.value} onChange={field.onChange} />
              )}
            />

            {errors.featuredImage && (
              <p className="text-sm text-red-500">
                {errors.featuredImage.message}
              </p>
            )}
          </div>

          {/* Tags */}
          <div className="space-y-2">
            <Label htmlFor="tags">Tags</Label>

            <Input id="tags" placeholder="React, Node, MongoDB" disabled />

            <p className="text-xs text-muted-foreground">
              Tag Input component will be added later.
            </p>
          </div>

          {/* Status */}
          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>

            <select
              id="status"
              {...register("status")}
              className="w-full rounded-md border p-2"
            >
              <option value="draft">Draft</option>

              <option value="published">Published</option>
            </select>

            {errors.status && (
              <p className="text-sm text-red-500">{errors.status.message}</p>
            )}
          </div>

          {/* SEO Title */}
          <div className="space-y-2">
            <Label htmlFor="seoTitle">SEO Title</Label>

            <Input
              id="seoTitle"
              placeholder="SEO Title"
              {...register("seoTitle")}
            />

            {errors.seoTitle && (
              <p className="text-sm text-red-500">{errors.seoTitle.message}</p>
            )}
          </div>

          {/* SEO Description */}
          <div className="space-y-2">
            <Label htmlFor="seoDescription">SEO Description</Label>

            <Textarea
              id="seoDescription"
              placeholder="SEO Description"
              {...register("seoDescription")}
            />

            {errors.seoDescription && (
              <p className="text-sm text-red-500">
                {errors.seoDescription.message}
              </p>
            )}
          </div>

          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading ? "Saving..." : "Save Blog"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

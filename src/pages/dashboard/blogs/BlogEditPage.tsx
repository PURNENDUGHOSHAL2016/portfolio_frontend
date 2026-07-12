import { useNavigate, useParams } from "react-router-dom"
import { toast } from "sonner"

import { BlogForm } from "@/components/blogs/BlogForm"

import {
  useGetBlogMutation,
  useUpdateBlogMutation,
} from "@/services/api/blogApi"

import type { BlogFormData } from "@/validations/blog.validation"
import { useEffect } from "react"

const BlogEditPage = () => {
  const { id } = useParams()

  const navigate = useNavigate()

  const [getBlog, { data, isLoading, error }] = useGetBlogMutation()

  const [
    updateBlog,
    {
      data: updateBlogData,
      isLoading: isUpdating,
      isSuccess: isUpdateSuccess,
      isError: isUpdateError,
      error: updateBlogError,
    },
  ] = useUpdateBlogMutation()

  const handleUpdate = (formData: BlogFormData) => {
    updateBlog({
      id: id!,
      data: formData,
    })
  }

  useEffect(() => {
    if (isUpdateSuccess) {
      toast.success((updateBlogData as any)?.message)
      navigate("/dashboard/blogs")
    } else if (isUpdateError) {
      toast.error((updateBlogError as any)?.data?.message)
    }
  }, [isUpdateSuccess, isUpdateError, updateBlogError])

  useEffect(() => {
    if (id) {
      getBlog(id)
    }
  }, [id, getBlog])

  if (isLoading) {
    return <div>Loading blog...</div>
  }

  if (error) {
    return <div>Blog not found</div>
  }

  return (
    <BlogForm
      defaultValues={{
        title: data?.data.title,
        slug: data?.data.slug,
        excerpt: data?.data.excerpt,
        content: data?.data.content,
        featuredImage: data?.data.featuredImage,
        tags: data?.data.tags,
        status: data?.data.status,
        seoTitle: data?.data.seoTitle,
        seoDescription: data?.data.seoDescription,
      }}
      onSubmit={handleUpdate}
      isLoading={isUpdating}
    />
  )
}

export default BlogEditPage

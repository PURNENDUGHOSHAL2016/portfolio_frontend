import { useNavigate } from "react-router-dom"
import { toast } from "sonner"
import { BlogForm } from "@/components/blogs/BlogForm"
import { useCreateBlogMutation } from "@/services/api/blogApi"
import type { BlogFormData } from "@/validations/blog.validation"
import { useEffect } from "react"

export const BlogCreatePage = () => {
  const navigate = useNavigate()

  const [createBlog, { data, isLoading, isSuccess, isError, error }] =
    useCreateBlogMutation()

  const handleCreate = (data: BlogFormData) => {
    createBlog(data)
  }

  useEffect(() => {
    if (isSuccess) {
      toast.success((data as any).message)
      navigate(`/dashboard/blogs`)
    } else if (isError) {
      toast.error((error as any).data?.message)
    }
  }, [isSuccess, isError, data, error, navigate])

  return <BlogForm onSubmit={handleCreate} isLoading={isLoading} />
}

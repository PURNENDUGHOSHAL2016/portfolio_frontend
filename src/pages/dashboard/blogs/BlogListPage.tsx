import { useEffect } from "react"
import { useGetBlogsMutation } from "@/services/api/blogApi"
import { toast } from "sonner"
import { DataTable } from "@/components/common/DataTable"
import { columns } from "./columns"

export const BlogListPage = () => {
  const [getBlogs, { data, isError, error }] =
    useGetBlogsMutation()

  useEffect(() => {
    getBlogs()
  }, [])

  useEffect(() => {
    if (isError) {
      toast.error((error as any)?.data?.message)
    }
  }, [isError, error])

  return <DataTable columns={columns} data={data?.data || []} />
}

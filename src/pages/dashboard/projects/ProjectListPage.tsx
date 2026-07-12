import { useEffect } from "react"
import { useGetProjectsMutation } from "@/services/api/projectApi"
import { toast } from "sonner"
import { useDeleteProjectMutation } from "@/services/api/projectApi"
import { DataTable } from "@/components/common/DataTable"
import { columns } from "./columns"

export const ProjectListPage = () => {
  const [getProjects, { data, isLoading, isError, error }] =
    useGetProjectsMutation()

  const [
    ,
    {
      data: deleteProjectData,
      isSuccess: isDeleteSuccess,
      isError: isDeleteError,
      error: deleteProjectError,
    },
  ] = useDeleteProjectMutation()


  useEffect(() => {
    if (isDeleteSuccess) {
      toast.success(deleteProjectData?.message)
    } else if (isDeleteError) {
      toast.error((deleteProjectError as any)?.data?.message)
    }
  }, [isDeleteSuccess, isDeleteError, deleteProjectError])

  useEffect(() => {
    getProjects()
  }, [])

  useEffect(() => {
    if (isError) {
      toast.error((error as any)?.data?.message)
    }
  }, [isError, error])

  if (isLoading) {
    return <div>Loading...</div>
  }

  return <DataTable columns={columns} data={data?.data || []} />
}

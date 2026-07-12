import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { toast } from "sonner"
import { ProjectForm } from "@/components/projects/ProjectForm"
import { useCreateProjectMutation } from "@/services/api/projectApi"

export const ProjectCreatePage = () => {
  const [createProject, { data, isLoading, isSuccess, isError, error }] =
    useCreateProjectMutation()
  const navigate = useNavigate()
  const handleCreate = (data: any) => {
    createProject(data)
  }

  useEffect(() => {
    if (isSuccess) {
      toast.success((data as any)?.data?.message)
      navigate("/dashboard/projects")
    } else if (isError) {
      toast.error((error as any)?.data?.message)
    }
  }, [isSuccess, isError, error])
  return <ProjectForm onSubmit={handleCreate} isLoading={isLoading} />
}

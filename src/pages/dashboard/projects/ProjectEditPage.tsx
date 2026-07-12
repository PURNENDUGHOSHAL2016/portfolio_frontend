import { useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { toast } from "sonner"
import { ProjectForm } from "@/components/projects/ProjectForm"
import {
  useGetProjectMutation,
  useUpdateProjectMutation,
} from "@/services/api/projectApi"

export const ProjectEditPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [getProject, { data }] = useGetProjectMutation()
  const [
    updateProject,
    { data: updateData, isLoading, isSuccess, isError, error },
  ] = useUpdateProjectMutation()

  useEffect(() => {
    if (id) {
      getProject({ data: id })
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  const handleUpdate = (formData: any) => {
    if (id) {
      updateProject({ id, data: formData })
    }
  }

  useEffect(() => {
    if (isSuccess) {
      toast.success((updateData as any)?.data?.message || "Project updated successfully")
      navigate("/dashboard/projects")
    } else if (isError) {
      toast.error((error as any)?.data?.message || "Failed to update project")
    }
  }, [isSuccess, isError, error, updateData, navigate])

  return (
    <ProjectForm
      defaultValues={{
        title: data?.data?.title,
        slug: data?.data?.slug,
        description: data?.data?.description,
        githubUrl: data?.data?.githubUrl,
        liveUrl: data?.data?.liveUrl,
        image: data?.data?.image,
        technologies: data?.data?.technologies,
        featured: data?.data?.featured,
      }}
      onSubmit={handleUpdate}
      isLoading={isLoading}
    />
  )
}

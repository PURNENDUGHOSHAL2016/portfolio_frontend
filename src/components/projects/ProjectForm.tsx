import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  projectSchema,
  type ProjectFormData,
} from "@/validations/project.validation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"

interface Props {
  defaultValues?: Partial<ProjectFormData>
  onSubmit: (data: ProjectFormData) => void
  isLoading?: boolean
}

export const ProjectForm = ({ defaultValues, onSubmit, isLoading }: Props) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProjectFormData>({
    resolver: zodResolver(projectSchema),
    defaultValues,
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle>Project Form</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label>Title</Label>
            <Input placeholder="Title" {...register("title")} />
            {errors.title && (
              <p className="text-sm text-red-500">{errors.title.message}</p>
            )}
          </div>
          <div>
            <Label>Slug</Label>
            <Input placeholder="Slug" {...register("slug")} />
            {errors.slug && (
              <p className="text-sm text-red-500">{errors.slug.message}</p>
            )}
          </div>
          <div>
            <Label>Description</Label>
            <Textarea placeholder="Description" {...register("description")} />
            {errors.description && (
              <p className="text-sm text-red-500">
                {errors.description.message}
              </p>
            )}
          </div>
          <div>
            <Label>GitHub URL</Label>
            <Input placeholder="GitHub URL" {...register("githubUrl")} />
            {errors.githubUrl && (
              <p className="text-sm text-red-500">{errors.githubUrl.message}</p>
            )}
          </div>
          <div>
            <Label>Live URL</Label>
            <Input placeholder="Live URL" {...register("liveUrl")} />
            {errors.liveUrl && (
              <p className="text-sm text-red-500">{errors.liveUrl.message}</p>
            )}
          </div>
          <div>
            <Label>Technologies</Label>
            <Input
              placeholder="React, Node, MongoDB"
              {...register("technologies")}
            />
            {errors.technologies && (
              <p className="text-sm text-red-500">
                {errors.technologies.message}
              </p>
            )}
          </div>
          <div>
            <Label>
              <input type="checkbox" {...register("featured")} />
              Featured
            </Label>
          </div>
          <Button type="submit" disabled={isLoading}>
            {isLoading ? "Saving..." : "Save"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

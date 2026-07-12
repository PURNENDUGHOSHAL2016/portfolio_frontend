import { EmptyState } from "@/components/common/EmptyState"
import { ProjectCard } from "./ProjectCard"
import type { ProjectListItem } from "@/types/project.types"

interface ProjectsGridProps {
  projects: ProjectListItem[]
}

export const ProjectsGrid = ({ projects }: ProjectsGridProps) => {
  if (!projects.length) {
    return (
      <EmptyState
        title="No projects found"
        description="No projects match your search. Try a different keyword."
      />
    )
  }

  return (
    <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3 animate-stagger">
      {projects.map((project) => (
        <ProjectCard key={project._id} project={project} />
      ))}
    </div>
  )
}

import { Badge } from "@/components/ui/badge"

interface ProjectTechStackProps {
  technologies: string[]
}

export const ProjectTechStack = ({ technologies }: ProjectTechStackProps) => {
  return (
    <section className="space-y-8">
      <h2 className="text-3xl font-bold">Tech Stack</h2>

      <div className="flex flex-wrap gap-3">
        {technologies.map((technology) => (
          <Badge key={technology} className="px-4 py-2 text-sm">
            {technology}
          </Badge>
        ))}
      </div>
    </section>
  )
}

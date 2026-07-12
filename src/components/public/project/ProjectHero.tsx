import { useNavigate } from "react-router-dom"
import { ArrowLeft, ExternalLink } from "lucide-react"
import { FaGithub } from "react-icons/fa"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface ProjectHeroProps {
  project: any
}

const FALLBACK_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='500' viewBox='0 0 1200 500'%3E%3Crect width='1200' height='500' fill='%23f1f5f9'/%3E%3Ctext x='50%25' y='50%25' font-family='sans-serif' font-size='24' fill='%2394a3b8' text-anchor='middle' dy='.3em'%3EProject Preview%3C/text%3E%3C/svg%3E"

export const ProjectHero = ({ project }: ProjectHeroProps) => {
  const navigate = useNavigate()

  return (
    <section className="space-y-8">
      {/* Back button */}
      <Button
        variant="ghost"
        size="sm"
        onClick={() => navigate("/projects")}
        className="group gap-2 text-muted-foreground hover:text-foreground -ml-2"
        aria-label="Back to projects"
      >
        <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
        Back to Projects
      </Button>

      {/* Hero Image */}
      <div className="overflow-hidden rounded-2xl border shadow-md">
        <img
          src={project?.image || FALLBACK_IMAGE}
          alt={`${project?.title ?? "Project"} — hero screenshot`}
          className="h-[400px] w-full object-cover transition-transform duration-700 hover:scale-105 lg:h-[500px]"
          onError={(e) => {
            ;(e.target as HTMLImageElement).src = FALLBACK_IMAGE
          }}
        />
      </div>

      {/* Title, Badges & Links */}
      <div className="space-y-5">
        <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
          {project?.title}
        </h1>

        <div className="flex flex-wrap gap-2">
          {project?.technologies?.map((tech: string) => (
            <Badge key={tech} variant="secondary">
              {tech}
            </Badge>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          {project?.liveUrl && (
            <Button asChild className="gap-2">
              <a href={project.liveUrl} target="_blank" rel="noreferrer">
                <ExternalLink className="h-4 w-4" />
                Live Demo
              </a>
            </Button>
          )}

          {project?.githubUrl && (
            <Button variant="outline" asChild className="gap-2">
              <a href={project.githubUrl} target="_blank" rel="noreferrer">
                <FaGithub className="h-4 w-4" />
                GitHub
              </a>
            </Button>
          )}
        </div>
      </div>
    </section>
  )
}

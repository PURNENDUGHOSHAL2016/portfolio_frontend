import { Link } from "react-router-dom"
import { ExternalLink, Star, Eye } from "lucide-react"
import { FaGithub } from "react-icons/fa"

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

import type { ProjectListItem } from "@/types/project.types"

interface ProjectCardProps {
  project: ProjectListItem & {
    status?: "development" | "coming-soon" | "completed"
    views?: number
  }
}

const FALLBACK_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='400' viewBox='0 0 600 400'%3E%3Crect width='600' height='400' fill='%230C0C1E'/%3E%3Ctext x='50%25' y='50%25' font-family='sans-serif' font-size='16' fill='%237C3AED' text-anchor='middle' dy='.3em'%3EProject Preview%3C/text%3E%3C/svg%3E"

export const ProjectCard = ({ project }: ProjectCardProps) => {
  const lowerTitle = project.title.toLowerCase()
  const status = lowerTitle.includes("cricket")
    ? "development"
    : lowerTitle.includes("rag")
      ? "coming-soon"
      : "completed"

  return (
    <Card className="group glass-card glow-hover border-border overflow-hidden transition-all duration-300">
      {/* Image Thumbnail with Gradient Overlay */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={project.image || FALLBACK_IMAGE}
          alt={`${project.title} preview`}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            ;(e.target as HTMLImageElement).src = FALLBACK_IMAGE
          }}
          loading="lazy"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C1E]/80 via-transparent to-transparent opacity-60" />

        {/* Badges Overlay */}
        <div className="absolute top-3 inset-x-3 flex items-center justify-between">
          {/* Status Badge */}
          {status === "development" ? (
            <Badge className="bg-amber-500/10 border border-amber-500/30 text-amber-400 font-semibold hover:bg-amber-500/20">
              In Development
            </Badge>
          ) : status === "coming-soon" ? (
            <Badge className="bg-purple-500/10 border border-purple-500/30 text-purple-400 font-semibold hover:bg-purple-500/20">
              Coming Soon
            </Badge>
          ) : (
            <div />
          )}

          {/* Featured Badge */}
          {project.featured && (
            <Badge className="gap-1 bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 font-semibold hover:bg-indigo-500/20">
              <Star className="h-3 w-3 fill-indigo-400" />
              Featured
            </Badge>
          )}
        </div>

        {/* View Count Overlay */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded-md bg-slate-950/80 px-2 py-0.5 text-xs text-slate-200 border border-slate-800">
          <Eye className="h-3 w-3" />
          <span>{project.views ?? 0}</span>
        </div>
      </div>

      <CardHeader className="pb-2">
        <h3 className="line-clamp-1 font-heading text-lg font-bold leading-tight text-foreground group-hover:text-primary transition-colors">
          {project.title}
        </h3>
      </CardHeader>

      <CardContent className="pb-4">
        <p className="text-muted-foreground line-clamp-2 text-sm leading-relaxed">
          {project.description}
        </p>

        {/* Tech Stack Badges */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((tech) => (
            <Badge key={tech} variant="secondary" className="bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20 text-[10px] font-semibold py-0">
              {tech}
            </Badge>
          ))}
          {project.technologies.length > 4 && (
            <Badge variant="outline" className="text-[10px] text-muted-foreground border-border">
              +{project.technologies.length - 4}
            </Badge>
          )}
        </div>
      </CardContent>

      <CardFooter className="flex items-center justify-between gap-2 pt-0">
        <Button asChild className="gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-5" size="default">
          <Link to={`/projects/${project.slug}`}>
            Details
          </Link>
        </Button>

        <div className="flex gap-2">
          {project.liveUrl && (
            <Button
              asChild
              variant="outline"
              size="icon"
              className="h-9 w-9 shrink-0 border-primary text-primary hover:bg-[#1E0A4A] hover:text-[#C4B5FD]"
            >
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} — Live Demo`}
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
          )}

          {project.githubUrl && (
            <Button
              asChild
              variant="outline"
              size="icon"
              className="h-9 w-9 shrink-0 border-primary text-primary hover:bg-[#1E0A4A] hover:text-[#C4B5FD]"
            >
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} — GitHub Repository`}
              >
                <FaGithub className="h-4 w-4" />
              </a>
            </Button>
          )}
        </div>
      </CardFooter>
    </Card>
  )
}

import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { useEffect } from "react"

import { Button } from "@/components/ui/button"
import { SectionHeader } from "@/components/common/SectionHeader"
import { ProjectSkeleton } from "@/components/common/skeletons"
import { ProjectCard } from "./ProjectCard"

import { useGetProjectsMutation } from "@/services/api/projectApi"

const fallbackProjects = [
  {
    _id: "mock-proj-1",
    title: "Educational ERP System",
    slug: "educational-erp-system",
    description: "Enterprise resource planning platform serving academic institutes. Fully customizable modules for grading, schedule coordination, and records.",
    image: "",
    technologies: ["React", "Node.js", "PostgreSQL", "Material UI"],
    featured: true,
    views: 312,
    liveUrl: "https://purnendughoshal.dev",
    githubUrl: "https://github.com/PURNENDUGHOSHAL2016",
    createdAt: "",
    updatedAt: "",
  },
  {
    _id: "mock-proj-2",
    title: "AI Government Tender Platform",
    slug: "ai-government-tender-platform",
    description: "An intelligent visual and textual analysis platform mapping regulatory filings to government procurement tenders dynamically.",
    image: "",
    technologies: ["React", "Node.js", "PostgreSQL", "FastAPI", "AI"],
    featured: true,
    views: 450,
    liveUrl: "https://purnendughoshal.dev",
    githubUrl: "https://github.com/PURNENDUGHOSHAL2016",
    createdAt: "",
    updatedAt: "",
  },
  {
    _id: "mock-proj-3",
    title: "Cricket Analytics AI Platform",
    slug: "cricket-analytics-ai-platform",
    description: "A deep learning visual tracking suite evaluating bowler release metrics and batsman execution strategies in real time.",
    image: "",
    technologies: ["Python", "OpenCV", "YOLOv8", "FastAPI"],
    featured: true,
    views: 180,
    liveUrl: "https://purnendughoshal.dev",
    githubUrl: "https://github.com/PURNENDUGHOSHAL2016",
    createdAt: "",
    updatedAt: "",
  },
]

export const FeaturedProjects = () => {
  const [getProjects, { data, isLoading }] = useGetProjectsMutation()

  useEffect(() => {
    getProjects()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const fetchedProjects = data?.data || []
  const featured = fetchedProjects.filter((p: any) => p.featured).slice(0, 3)
  // Fall back silently to mock data if API is empty or fails, ensuring perfect UX
  const featuredProjects = featured.length > 0 ? featured : fallbackProjects

  return (
    <section className="container mx-auto px-4 py-24 sm:px-6">
      <SectionHeader
        label="Portfolio"
        title="Featured Work"
        subtitle="A collection of systems I've built, showcasing my progression into full stack systems and artificial intelligence."
      />

      {isLoading ? (
        <div className="grid gap-8 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <ProjectSkeleton key={i} />
          ))}
        </div>
      ) : (
        <>
          <div className="grid gap-8 lg:grid-cols-3 animate-stagger">
            {featuredProjects.map((project: any) => (
              <ProjectCard key={project._id} project={project} />
            ))}
          </div>

          <div className="mt-14 text-center">
            <Button asChild size="lg" variant="outline" className="group gap-2 border-primary/20 hover:bg-primary/10">
              <Link to="/projects">
                View All Projects
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </>
      )}
    </section>
  )
}

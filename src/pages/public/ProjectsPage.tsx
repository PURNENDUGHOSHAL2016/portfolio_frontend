import { useEffect, useMemo, useState } from "react"
import { useGetProjectsMutation } from "@/services/api/projectApi"
import { SEO } from "@/components/common/SEO"
import { ProjectSkeleton } from "@/components/common/skeletons"
import { ErrorState } from "@/components/common/ErrorState"
import { ProjectsGrid } from "@/components/public/project/ProjectsGrid"
import { ProjectSearch } from "@/components/public/project/ProjectSearch"
import { cn } from "@/lib/utils"

const filters = [
  { id: "all", label: "All Projects" },
  { id: "full-stack", label: "Full Stack" },
  { id: "ai", label: "AI & ML" },
  { id: "government", label: "Government" },
  { id: "freelance", label: "Freelance" },
]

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
    featured: false,
    views: 180,
    liveUrl: "https://purnendughoshal.dev",
    githubUrl: "https://github.com/PURNENDUGHOSHAL2016",
    createdAt: "",
    updatedAt: "",
  },
  {
    _id: "mock-proj-4",
    title: "RAG Knowledge Assistant",
    slug: "rag-knowledge-assistant",
    description: "Retrieval-Augmented Generation (RAG) agent integrating custom documentation sets with language models securely.",
    image: "",
    technologies: ["LangChain", "ChromaDB", "FastAPI", "React"],
    featured: false,
    views: 92,
    liveUrl: "https://purnendughoshal.dev",
    githubUrl: "https://github.com/PURNENDUGHOSHAL2016",
    createdAt: "",
    updatedAt: "",
  },
  {
    _id: "mock-proj-5",
    title: "E-Commerce Platform",
    slug: "e-commerce-platform",
    description: "High-performance consumer-facing catalog system featuring advanced search indexing and seamless checkout integrations.",
    image: "",
    technologies: ["React", "Node.js", "MySQL"],
    featured: false,
    views: 240,
    liveUrl: "https://purnendughoshal.dev",
    githubUrl: "https://github.com/PURNENDUGHOSHAL2016",
    createdAt: "",
    updatedAt: "",
  },
]

export const ProjectsPage = () => {
  const [getProjects, { data, isLoading, isError }] = useGetProjectsMutation()
  const [activeFilter, setActiveFilter] = useState("all")
  const [search, setSearch] = useState("")

  useEffect(() => {
    getProjects()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const fetchedProjects = data?.data || []
  const projects = fetchedProjects.length > 0 ? fetchedProjects : fallbackProjects

  const filteredProjects = useMemo(() => {
    let result = projects

    // Search query filter
    if (search) {
      const q = search.toLowerCase()
      result = result.filter(
        (project: any) =>
          project.title.toLowerCase().includes(q) ||
          project.description?.toLowerCase().includes(q) ||
          project.technologies?.some((t: string) => t.toLowerCase().includes(q))
      )
    }

    // Category tab filter
    if (activeFilter !== "all") {
      result = result.filter((project: any) => {
        const title = project.title.toLowerCase()
        const desc = project.description?.toLowerCase() || ""
        const tech = project.technologies?.map((t: string) => t.toLowerCase()) || []

        if (activeFilter === "ai") {
          return (
            title.includes("ai") ||
            title.includes("analytics") ||
            title.includes("rag") ||
            desc.includes("ai") ||
            desc.includes("langchain") ||
            tech.includes("python") ||
            tech.includes("opencv") ||
            tech.includes("yolov8") ||
            tech.includes("langchain")
          )
        }
        if (activeFilter === "government") {
          return title.includes("government") || title.includes("tender") || desc.includes("government")
        }
        if (activeFilter === "full-stack") {
          return (
            tech.includes("node") ||
            tech.includes("express") ||
            tech.includes("postgresql") ||
            tech.includes("mysql") ||
            tech.includes("mongodb")
          )
        }
        if (activeFilter === "freelance") {
          return title.includes("commerce") || title.includes("erp") || desc.includes("freelance")
        }
        return true
      })
    }

    return result
  }, [projects, search, activeFilter])

  return (
    <>
      <SEO
        title="Projects"
        description="Explore the web development and artificial intelligence projects built by Purnendu Ghoshal."
      />

      <div className="container mx-auto space-y-10 px-4 py-24 sm:px-6">
        <div className="animate-slide-up">
          <h1 className="font-heading text-5xl font-bold tracking-tight">Projects</h1>
          <p className="text-muted-foreground mt-4 text-lg">
            Explore my latest work, including full stack systems and artificial intelligence integrations.
          </p>
        </div>

        {/* Search & Tabs Controls */}
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <ProjectSearch value={search} onChange={setSearch} />

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={cn(
                  "rounded-lg px-4 py-2 text-xs font-semibold tracking-wide uppercase transition-all duration-300 border",
                  activeFilter === filter.id
                    ? "bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-600/20"
                    : "bg-card border-border text-muted-foreground hover:text-foreground hover:bg-muted"
                )}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {isLoading && (
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <ProjectSkeleton key={i} />
            ))}
          </div>
        )}

        {isError && !isLoading && (
          <ErrorState
            title="Failed to load projects"
            description="An error occurred while fetching projects. Please try again."
            onRetry={() => getProjects()}
          />
        )}

        {!isLoading && !isError && (
          <ProjectsGrid projects={filteredProjects} />
        )}
      </div>
    </>
  )
}

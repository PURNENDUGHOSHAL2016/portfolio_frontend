import { useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"

import { useGetProjectsMutation } from "@/services/api/projectApi"

import { SEO } from "@/components/common/SEO"
import { ProjectSkeleton } from "@/components/common/skeletons"
import { ErrorState } from "@/components/common/ErrorState"
import { ProjectHero } from "@/components/public/project/ProjectHero"
import { ProjectOverview } from "@/components/public/project/ProjectOverview"
import { ProjectFeatures } from "@/components/public/project/ProjectFeatures"
import { ProjectTechStack } from "@/components/public/project/ProjectTechStack"
import { ProjectChallenges } from "@/components/public/project/ProjectChallenges"
import { ProjectSolutions } from "@/components/public/project/ProjectSolutions"
import { ProjectGallery } from "@/components/public/project/ProjectGallery"
import { ProjectMetrics } from "@/components/public/project/ProjectMetrics"

const fallbackProjects = [
  {
    _id: "mock-proj-1",
    title: "Educational ERP System",
    slug: "educational-erp-system",
    description: "Enterprise resource planning platform serving academic institutes. Fully customizable modules for grading, schedule coordination, and records.",
    image: "",
    technologies: ["React", "Node.js", "PostgreSQL", "Material UI"],
    features: [
      "Modular dashboard for students, teachers, and admins",
      "Automated grade calculation and transcripts generation",
      "Dynamic scheduling and timetables coordination module",
      "Database schema designed for high-concurrency access patterns"
    ],
    challenges: ["Handling concurrent grading requests during finals", "Creating complex database joins for unified reports"],
    solutions: ["Optimized indexing and database lock queues", "Implemented materialized views for analytics generation"],
    gallery: [],
    metrics: [{ label: "Concurrent Users", value: "500+" }, { label: "Query Speed Up", value: "45%" }],
    featured: true,
    views: 312,
  },
  {
    _id: "mock-proj-2",
    title: "AI Government Tender Platform",
    slug: "ai-government-tender-platform",
    description: "An intelligent visual and textual analysis platform mapping regulatory filings to government procurement tenders dynamically.",
    image: "",
    technologies: ["React", "Node.js", "PostgreSQL", "FastAPI", "AI"],
    features: [
      "Natural Language Parsing on massive government PDF filings",
      "Dynamic document vector embeddings generation",
      "Search matching algorithm with custom cosine distance calculations",
      "Real-time notifications on tender matches"
    ],
    challenges: ["Extracting semi-structured information from scan PDFs", "Scalability of embedding generations"],
    solutions: ["Utilized OCR parser pipelines", "Integrated asynchronous queue workers with FastAPI background tasks"],
    gallery: [],
    metrics: [{ label: "Match Precision", value: "94%" }, { label: "Daily Filings Processed", value: "2,000+" }],
    featured: true,
    views: 450,
  },
  {
    _id: "mock-proj-3",
    title: "Cricket Analytics AI Platform",
    slug: "cricket-analytics-ai-platform",
    description: "A deep learning visual tracking suite evaluating bowler release metrics and batsman execution strategies in real time.",
    image: "",
    technologies: ["Python", "OpenCV", "YOLOv8", "FastAPI"],
    features: [
      "Real-time tracking of ball velocities and trajectories",
      "Batsman pose estimation and stroke category predictions",
      "Automated analytics reporting dashboard with custom visuals",
      "Under development: ball spin calculations"
    ],
    challenges: ["Tracking low contrast balls at high speeds", "Achieving real-time inference rates on edge hardware"],
    solutions: ["Tuned YOLOv8 hyper-parameters for ball dimensions", "Implemented model quantization and TensorRT caching"],
    gallery: [],
    metrics: [{ label: "Inference Speed", value: "45 FPS" }, { label: "Velocity Estimation Accuracy", value: "91%" }],
    featured: false,
    views: 180,
  },
  {
    _id: "mock-proj-4",
    title: "RAG Knowledge Assistant",
    slug: "rag-knowledge-assistant",
    description: "Retrieval-Augmented Generation (RAG) agent integrating custom documentation sets with language models securely.",
    image: "",
    technologies: ["LangChain", "ChromaDB", "FastAPI", "React"],
    features: [
      "Semantic indexing using ChromaDB vector store",
      "Context compression and query prompt routing",
      "Beautiful React-based chat canvas with copy options",
      "Support for multiple file uploads"
    ],
    challenges: ["LLM hallucination with complex engineering manuals", "Handling long-form text context window constraints"],
    solutions: ["Implemented custom chunking strategies", "Utilized recursive summaries and contextual metadata enrichment"],
    gallery: [],
    metrics: [{ label: "Hallucination Rate", value: "< 2%" }, { label: "Query Response Time", value: "1.2s" }],
    featured: false,
    views: 92,
  },
  {
    _id: "mock-proj-5",
    title: "E-Commerce Platform",
    slug: "e-commerce-platform",
    description: "High-performance consumer-facing catalog system featuring advanced search indexing and seamless checkout integrations.",
    image: "",
    technologies: ["React", "Node.js", "MySQL"],
    features: [
      "Dynamic catalog filtering and caching mechanisms",
      "Stripe checkout integration",
      "Responsive UI layout styled with Tailwind CSS",
      "Full admin inventory management dashboard"
    ],
    challenges: ["Optimizing catalog image load speeds", "Preventing double payment states"],
    solutions: ["Configured Cloudinary image transformation pipelines", "Implemented transactional database operations with strict locks"],
    gallery: [],
    metrics: [{ label: "Load Speed Index", value: "1.4s" }, { label: "Order Completion Rate", value: "99.8%" }],
    featured: false,
    views: 240,
  },
]

export const ProjectDetailsPage = () => {
  const { slug } = useParams()
  const navigate = useNavigate()

  const [getProject, { data, isLoading, isError }] = useGetProjectsMutation()

  useEffect(() => {
    if (slug) {
      getProject()
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug])

  const fetchedProjects = data?.data || []
  const projects = fetchedProjects.length > 0 ? fetchedProjects : fallbackProjects
  const project = projects.find((p: any) => p.slug === slug)

  if (isLoading) {
    return (
      <div className="container mx-auto space-y-10 px-4 py-20 sm:px-6">
        <ProjectSkeleton />
      </div>
    )
  }

  if (isError || (!isLoading && !project)) {
    return (
      <div className="container mx-auto px-4 py-24 sm:px-6">
        <ErrorState
          title="Project not found"
          description="This project doesn't exist or has been removed."
          onRetry={() => navigate("/projects")}
        />
      </div>
    )
  }

  return (
    <>
      <SEO
        title={project?.title}
        description={project?.description}
        image={project?.image}
      />

      <div className="container mx-auto space-y-20 px-4 py-20 sm:px-6">
        <ProjectHero project={project} />

        <ProjectOverview description={project?.description ?? ""} />

        <ProjectTechStack
          technologies={
            Array.isArray(project?.technologies) ? project.technologies : []
          }
        />

        <ProjectFeatures
          features={
            Array.isArray(project?.features) ? project.features : []
          }
        />

        <ProjectChallenges
          challenges={
            Array.isArray(project?.challenges) ? project.challenges : []
          }
        />

        <ProjectSolutions
          solutions={
            Array.isArray(project?.solutions) ? project.solutions : []
          }
        />

        <ProjectGallery
          title={project?.title}
          images={Array.isArray(project?.gallery) ? project.gallery : []}
        />

        <ProjectMetrics
          metrics={Array.isArray(project?.metrics) ? project.metrics : []}
        />
      </div>
    </>
  )
}

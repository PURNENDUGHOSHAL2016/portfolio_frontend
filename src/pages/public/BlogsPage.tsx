import { useEffect, useMemo, useState } from "react"

import { useGetBlogsMutation } from "@/services/api/blogApi"
import { SEO } from "@/components/common/SEO"
import { BlogSkeleton } from "@/components/common/skeletons"
import { ErrorState } from "@/components/common/ErrorState"
import { BlogSearch } from "@/components/public/blog/BlogSearch"
import { BlogsGrid } from "@/components/public/blog/BlogsGrid"

const fallbackBlogs = [
  {
    _id: "mock-1",
    title: "Why I am building a Cricket Analytics AI Platform",
    excerpt: "An inside look at utilizing YOLOv8 object detection and FastAPI to analyze bowler release angles and batsman strokes in real time.",
    featuredImage: "",
    tags: ["Python", "YOLOv8", "FastAPI", "OpenCV"],
    readingTime: 6,
    createdAt: new Date().toISOString(),
    slug: "building-cricket-analytics-ai-platform",
  },
  {
    _id: "mock-2",
    title: "Migrating PHP to React — 5 lessons",
    excerpt: "Key architectural strategies and state mapping lessons learned while moving a legacy application to React 19.",
    featuredImage: "",
    tags: ["React", "PHP", "Migration", "Architecture"],
    readingTime: 4,
    createdAt: new Date().toISOString(),
    slug: "migrating-php-to-react-lessons",
  },
  {
    _id: "mock-3",
    title: "My 6-month journey from Full Stack to AI Engineer",
    excerpt: "A tactical guide outlining the courses, mathematics, algorithms, and practical frameworks required to pivot from web development to machine learning.",
    featuredImage: "",
    tags: ["AI Transition", "Career Pivot", "Mathematics", "Machine Learning"],
    readingTime: 8,
    createdAt: new Date().toISOString(),
    slug: "full-stack-to-ai-engineer-roadmap",
  },
]

export const BlogsPage = () => {
  const [getBlogs, { data, isLoading, isError }] = useGetBlogsMutation()

  useEffect(() => {
    getBlogs()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const [search, setSearch] = useState("")

  const fetchedBlogs = data?.data || []
  const blogs = fetchedBlogs.length > 0 ? fetchedBlogs : fallbackBlogs

  const filteredBlogs = useMemo(() => {
    if (!search) return blogs
    const q = search.toLowerCase()
    return blogs.filter(
      (blog: any) =>
        blog.title.toLowerCase().includes(q) ||
        blog.excerpt?.toLowerCase().includes(q) ||
        blog.tags?.some((t: string) => t.toLowerCase().includes(q))
    )
  }, [blogs, search])

  return (
    <>
      <SEO
        title="Blog"
        description="Articles about software engineering, React, Node.js, TypeScript, and modern web development by Purnendu Ghoshal."
      />

      <div className="container mx-auto space-y-10 px-4 py-24 sm:px-6">
        <div className="animate-slide-up">
          <h1 className="font-heading text-5xl font-bold tracking-tight">Blog</h1>
          <p className="text-muted-foreground mt-4 text-lg">
            Articles about software engineering, React, Node.js, and modern web
            development.
          </p>
        </div>

        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <BlogSearch value={search} onChange={setSearch} />
          
          <a
            href="https://hashnode.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold uppercase tracking-wider text-primary hover:text-accent transition-colors"
          >
            Read on Hashnode →
          </a>
        </div>

        {isLoading && (
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <BlogSkeleton key={i} />
            ))}
          </div>
        )}

        {isError && !isLoading && (
          <ErrorState
            title="Failed to load articles"
            description="An error occurred while fetching blog posts. Please try again."
            onRetry={() => getBlogs()}
          />
        )}

        {!isLoading && !isError && (
          <BlogsGrid blogs={filteredBlogs} />
        )}
      </div>
    </>
  )
}

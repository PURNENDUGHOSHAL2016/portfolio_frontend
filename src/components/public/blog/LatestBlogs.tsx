import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { useEffect } from "react"

import { Button } from "@/components/ui/button"
import { SectionHeader } from "@/components/common/SectionHeader"
import { BlogSkeleton } from "@/components/common/skeletons"
import { BlogCard } from "./BlogCard"

import { useGetBlogsMutation } from "@/services/api/blogApi"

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

export const LatestBlogs = () => {
  const [getBlogs, { data, isLoading }] = useGetBlogsMutation()

  useEffect(() => {
    getBlogs()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const fetchedBlogs = data?.data?.slice(0, 3) || []
  // Fall back silently to mock data if API is empty or fails, ensuring perfect UX
  const latestBlogs = fetchedBlogs.length > 0 ? fetchedBlogs : fallbackBlogs

  return (
    <section className="bg-alternate border-t border-border py-24">
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeader
          label="From the Blog"
          title="Latest Articles"
          subtitle="Thoughts on software engineering, React, Node.js, and modern web development."
        />

        {isLoading ? (
          <div className="grid gap-8 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <BlogSkeleton key={i} />
            ))}
          </div>
        ) : (
          <>
            <div className="grid gap-8 lg:grid-cols-3 animate-stagger">
              {latestBlogs.map((blog: any) => (
                <BlogCard key={blog._id} blog={blog} />
              ))}
            </div>

            <div className="mt-14 flex justify-center gap-4">
              <Button asChild size="lg" variant="outline" className="group gap-2 border-primary/20 hover:bg-primary/10">
                <Link to="/blogs">
                  View All Articles
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </Button>

              <Button asChild size="lg" variant="secondary" className="gap-2">
                <a href="https://hashnode.com" target="_blank" rel="noopener noreferrer">
                  Read on Hashnode
                </a>
              </Button>
            </div>
          </>
        )}
      </div>
    </section>
  )
}

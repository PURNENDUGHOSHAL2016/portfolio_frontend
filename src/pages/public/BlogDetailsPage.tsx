import { useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"

import { useGetBlogMutation } from "@/services/api/blogApi"

import { SEO } from "@/components/common/SEO"
import { ErrorState } from "@/components/common/ErrorState"
import { Skeleton } from "@/components/ui/skeleton"
import { BlogHero } from "@/components/public/blog/BlogHero"
import { BlogMeta } from "@/components/public/blog/BlogMeta"
import { BlogContent } from "@/components/public/blog/BlogContent"
import { BlogShare } from "@/components/public/blog/BlogShare"

const BlogDetailsSkeleton = () => (
  <div className="space-y-8">
    <Skeleton className="h-[400px] w-full rounded-2xl" />
    <Skeleton className="h-10 w-3/4" />
    <div className="flex gap-4">
      <Skeleton className="h-5 w-32" />
      <Skeleton className="h-5 w-24" />
      <Skeleton className="h-5 w-28" />
    </div>
    <div className="space-y-4">
      {[1, 2, 3, 4, 5].map((i) => (
        <Skeleton key={i} className={`h-4 ${i === 5 ? "w-2/3" : "w-full"}`} />
      ))}
    </div>
  </div>
)

export const BlogDetailsPage = () => {
  const { slug } = useParams()
  const navigate = useNavigate()

  const [getBlog, { data, isLoading, isError }] = useGetBlogMutation()

  useEffect(() => {
    if (slug) getBlog(slug)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug])

  if (isLoading) {
    return (
      <div className="container mx-auto max-w-4xl px-4 py-20 sm:px-6">
        <BlogDetailsSkeleton />
      </div>
    )
  }

  if (isError || (!isLoading && !data?.data)) {
    return (
      <div className="container mx-auto px-4 py-24 sm:px-6">
        <ErrorState
          title="Article not found"
          description="This blog post doesn't exist or has been removed."
          onRetry={() => navigate("/blogs")}
        />
      </div>
    )
  }

  const blog = data?.data

  return (
    <>
      <SEO
        title={blog?.title}
        description={blog?.excerpt}
        image={blog?.featuredImage}
      />

      <div className="container mx-auto max-w-4xl space-y-12 px-4 py-20 sm:px-6">
        <BlogHero title={blog?.title} image={blog?.featuredImage} />

        <BlogMeta
          author="Purnendu Ghoshal"
          createdAt={blog?.createdAt}
          readingTime={blog?.readingTime ?? 5}
        />

        <BlogContent content={blog?.content ?? ""} />

        <BlogShare title={blog?.title} />
      </div>
    </>
  )
}

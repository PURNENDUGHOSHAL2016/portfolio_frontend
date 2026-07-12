import { EmptyState } from "@/components/common/EmptyState"
import { BlogCard } from "./BlogCard"
import type { BlogListItem } from "@/types/blog.types"

interface BlogsGridProps {
  blogs: BlogListItem[]
}

export const BlogsGrid = ({ blogs }: BlogsGridProps) => {
  if (!blogs.length) {
    return (
      <EmptyState
        title="No articles found"
        description="No blog posts match your search. Try a different keyword."
      />
    )
  }

  return (
    <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3 animate-stagger">
      {blogs.map((blog) => (
        <BlogCard key={blog._id} blog={blog} />
      ))}
    </div>
  )
}

import { Link } from "react-router-dom"
import { Calendar, Clock, Tag } from "lucide-react"
import { format, parseISO } from "date-fns"

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

import type { BlogListItem } from "@/types/blog.types"

interface BlogCardProps {
  blog: BlogListItem
}

const formatDate = (dateStr: string) => {
  try {
    return format(parseISO(dateStr), "MMM d, yyyy")
  } catch {
    return dateStr
  }
}

export const BlogCard = ({ blog }: BlogCardProps) => {
  return (
    <Card className="group flex flex-col overflow-hidden glass-card glow-hover border-indigo-500/15 transition-all duration-300">
      {/* Featured Image or Gradient Cover */}
      <div className="relative h-52 overflow-hidden">
        {blog.featuredImage ? (
          <>
            <img
              src={blog.featuredImage}
              alt={`${blog.title} cover image`}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </>
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-indigo-600 via-purple-600 to-cyan-500 transition-transform duration-500 group-hover:scale-105 flex items-center justify-center p-6">
            <span className="font-heading text-lg font-bold text-white text-center drop-shadow-md">
              {blog.title}
            </span>
          </div>
        )}
      </div>

      <CardHeader className="pb-2">
        <h3 className="line-clamp-2 font-heading text-lg font-bold leading-snug text-foreground group-hover:text-primary transition-colors">
          {blog.title}
        </h3>
      </CardHeader>

      <CardContent className="flex-1 pb-4">
        {/* Meta */}
        <div className="mb-3 flex flex-wrap gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            {formatDate(blog.createdAt)}
          </span>

          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {blog.readingTime ?? 5} min read
          </span>
        </div>

        <p className="text-muted-foreground line-clamp-3 text-sm leading-relaxed">
          {blog.excerpt}
        </p>

        {/* Tags */}
        {blog.tags && blog.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-1.5">
            <Tag className="h-3 w-3 text-muted-foreground" />
            {blog.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="secondary" className="bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20 text-[10px] font-semibold py-0">
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>

      <CardFooter className="pt-0 justify-center">
        <Button asChild variant="outline" className="group/btn gap-2 border-primary text-primary hover:bg-[#1E0A4A] hover:text-[#C4B5FD] px-6" size="default">
          <Link to={`/blogs/${blog.slug}`}>
            Read Article
          </Link>
        </Button>
      </CardFooter>
    </Card>
  )
}

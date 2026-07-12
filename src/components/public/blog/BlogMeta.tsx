import { Calendar, Clock, User } from "lucide-react"

interface BlogMetaProps {
  author: string
  createdAt: string
  readingTime: number
}

export const BlogMeta = ({ author, createdAt, readingTime }: BlogMetaProps) => {
  return (
    <div className="flex flex-wrap gap-6 text-muted-foreground">
      <div className="flex items-center gap-2">
        <User className="h-4 w-4" />

        {author}
      </div>

      <div className="flex items-center gap-2">
        <Calendar className="h-4 w-4" />

        {createdAt}
      </div>

      <div className="flex items-center gap-2">
        <Clock className="h-4 w-4" />
        {readingTime} min read
      </div>
    </div>
  )
}

import { Link } from "react-router-dom"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

import { Badge } from "@/components/ui/badge"

import { Button } from "@/components/ui/button"

const blogs = [
  {
    id: "1",
    title: "React 19 Complete Guide",
    status: "Published",
    createdAt: "2 days ago",
  },
  {
    id: "2",
    title: "Node.js Best Practices",
    status: "Draft",
    createdAt: "5 days ago",
  },
  {
    id: "3",
    title: "Modern Redux Toolkit",
    status: "Published",
    createdAt: "1 week ago",
  },
]

export const RecentBlogs = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Blogs</CardTitle>
      </CardHeader>

      <CardContent>
        <div className="space-y-4">
          {blogs.map((blog) => (
            <div
              key={blog.id}
              className="flex items-center justify-between border-b pb-3 last:border-0"
            >
              <div className="space-y-1">
                <h4 className="font-medium">{blog.title}</h4>

                <div className="flex items-center gap-2">
                  <Badge
                    variant={
                      blog.status === "Published" ? "default" : "secondary"
                    }
                  >
                    {blog.status}
                  </Badge>

                  <span className="text-xs text-muted-foreground">
                    {blog.createdAt}
                  </span>
                </div>
              </div>

              <Button asChild variant="outline" size="sm">
                <Link to={`/dashboard/blogs/${blog.id}/edit`}>Edit</Link>
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

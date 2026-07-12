import { Link } from "react-router-dom"

import { BookOpen, FolderKanban, FileText, Mail } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

import { Button } from "@/components/ui/button"

const actions = [
  {
    title: "New Blog",
    icon: BookOpen,
    href: "/dashboard/blogs/create",
  },
  {
    title: "New Project",
    icon: FolderKanban,
    href: "/dashboard/projects/create",
  },
  {
    title: "Upload Resume",
    icon: FileText,
    href: "/dashboard/resume",
  },
  {
    title: "Messages",
    icon: Mail,
    href: "/dashboard/messages",
  },
]

export const QuickActions = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>

      <CardContent className="space-y-3">
        {actions.map((action) => {
          const Icon = action.icon

          return (
            <Button
              key={action.title}
              asChild
              variant="outline"
              className="w-full justify-start"
            >
              <Link to={action.href}>
                <Icon className="mr-2 h-4 w-4" />

                {action.title}
              </Link>
            </Button>
          )
        })}
      </CardContent>
    </Card>
  )
}

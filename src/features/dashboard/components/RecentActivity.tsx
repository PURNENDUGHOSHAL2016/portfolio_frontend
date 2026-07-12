import { BookOpen, FolderKanban, Mail } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const activities = [
  {
    id: "1",
    title: "New Blog Published",
    description: "React 19 Complete Guide",
    type: "blog",
    createdAt: "2 hours ago",
  },
  {
    id: "2",
    title: "Project Updated",
    description: "Portfolio Website",
    type: "project",
    createdAt: "5 hours ago",
  },
  {
    id: "3",
    title: "New Contact Message",
    description: "John Doe",
    type: "message",
    createdAt: "Yesterday",
  },
]

const getIcon = (type: string) => {
  switch (type) {
    case "blog":
      return <BookOpen className="h-5 w-5 text-blue-500" />

    case "project":
      return <FolderKanban className="h-5 w-5 text-green-500" />

    case "message":
      return <Mail className="h-5 w-5 text-orange-500" />

    default:
      return null
  }
}

export const RecentActivity = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>

      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start gap-3">
              {getIcon(activity.type)}

              <div className="flex-1">
                <h4 className="font-medium">{activity.title}</h4>

                <p className="text-sm text-muted-foreground">
                  {activity.description}
                </p>
              </div>

              <span className="text-xs text-muted-foreground">
                {activity.createdAt}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

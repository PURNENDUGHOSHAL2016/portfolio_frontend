import { BookOpen, Eye, FolderKanban, Mail } from "lucide-react"
import { StatsCard } from "./components/StatsCard"
import { VisitorsChart } from "./components/VisitorsChart"
import { RecentActivity } from "./components/RecentActivity"
import { RecentBlogs } from "./components/RecentBlogs"
import { QuickActions } from "./components/QuickActions"

export const DashboardPage = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <StatsCard
          title="Projects"
          value={12}
          icon={<FolderKanban className="h-6 w-6 text-primary" />}
        />

        <StatsCard
          title="Blogs"
          value={8}
          icon={<BookOpen className="h-6 w-6 text-primary" />}
        />

        <StatsCard
          title="Messages"
          value={15}
          icon={<Mail className="h-6 w-6 text-primary" />}
        />

        <StatsCard
          title="Visitors"
          value="15.2K"
          icon={<Eye className="h-6 w-6 text-primary" />}
        />
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <VisitorsChart />
        </div>

        <RecentActivity />
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RecentBlogs />
        </div>
        <QuickActions />
      </div>
    </div>
  )
}

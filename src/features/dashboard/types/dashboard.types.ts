export interface DashboardStats {
  totalProjects: number
  totalBlogs: number
  totalMessages: number
  totalVisitors: number
}

export interface Activity {
  id: string
  title: string
  description: string
  type: "blog" | "project" | "message"
  createdAt: string
}

export interface DashboardData {
  stats: DashboardStats
  activities: Activity[]
}

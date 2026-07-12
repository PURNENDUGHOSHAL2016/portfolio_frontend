import { createBrowserRouter } from "react-router-dom"
import { AuthGuard } from "@/guards/AuthGuard"
import { GuestGuard } from "@/guards/GuestGuard"
import { RootLayout } from "@/components/layout/RootLayout"
import { PublicLayout } from "../../layouts/PublicLayout"
import { AuthLayout } from "../../layouts/AuthLayout"
import { DashboardLayout } from "../../layouts/DashboardLayout"
import { HomePage } from "../../pages/public/HomePage"
import { LoginPage } from "../../pages/auth/LoginPage"
import { DashboardPage } from "../../pages/dashboard/DashboardPage"
import { ProjectListPage } from "@/pages/dashboard/projects/ProjectListPage"
import { ProjectEditPage } from "@/pages/dashboard/projects/ProjectEditPage"
import { ProjectCreatePage } from "@/pages/dashboard/projects/ProjectCreatePage"
import { BlogListPage } from "@/pages/dashboard/blogs/BlogListPage"
import { ProjectsPage } from "@/pages/public/ProjectsPage"
import { ProjectDetailsPage } from "@/pages/public/ProjectDetailsPage"
import { BlogsPage } from "@/pages/public/BlogsPage"
import { BlogDetailsPage } from "@/pages/public/BlogDetailsPage"
import { ContactPage } from "@/pages/public/ContactPage"
import { ResumePage } from "@/pages/public/ResumePage"
import { NotFoundPage } from "@/pages/public/NotFoundPage"

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        element: <PublicLayout />,
        children: [
          {
            path: "/",
            element: <HomePage />,
          },
          {
            path: "/projects",
            element: <ProjectsPage />,
          },
          {
            path: "/projects/:slug",
            element: <ProjectDetailsPage />,
          },
          {
            path: "/blogs",
            element: <BlogsPage />,
          },
          {
            path: "/blogs/:slug",
            element: <BlogDetailsPage />,
          },
          {
            path: "/contact",
            element: <ContactPage />,
          },
          {
            path: "/resume",
            element: <ResumePage />,
          },
          {
            path: "*",
            element: <NotFoundPage />,
          },
        ],
      },

      {
        element: <AuthLayout />,
        children: [
          {
            path: "/login",
            element: (
              <GuestGuard>
                <LoginPage />
              </GuestGuard>
            ),
          },
        ],
      },

      {
        element: <DashboardLayout />,
        children: [
          {
            path: "/dashboard",
            element: (
              <AuthGuard>
                <DashboardPage />
              </AuthGuard>
            ),
            children: [
              { index: true, element: <DashboardPage /> },
              { path: "projects", element: <ProjectListPage /> },
              { path: "projects/create", element: <ProjectCreatePage /> },
              { path: "projects/:id/edit", element: <ProjectEditPage /> },
              { path: "blogs", element: <BlogListPage /> },
            ],
          },
        ],
      },
    ],
  },
])

import { Outlet } from "react-router-dom"

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"

import { AppSidebar } from "@/components/layout/AppSidebar"
import { DashboardHeader } from "@/components/layout/DashboardHeader"

export const DashboardLayout = () => {
  return (
    <SidebarProvider>
      <AppSidebar />

      <main className="flex-1">
        <div className="flex items-center">
          <SidebarTrigger />

          <div className="flex-1">
            <DashboardHeader />
          </div>
        </div>

        <div className="p-6">
          <Outlet />
        </div>
      </main>
    </SidebarProvider>
  )
}

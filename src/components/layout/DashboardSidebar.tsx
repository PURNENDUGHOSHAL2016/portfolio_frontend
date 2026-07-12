import { NavLink } from "react-router-dom"
import { dashboardNav } from "./DashboardNav"

export const DashboardSidebar = () => {
  return (
    <aside className="min-h-screen w-64 border-r">
      <div className="flex h-16 items-center border-b px-4">
        <h2 className="text-lg font-bold">Portfolio Admin</h2>
      </div>

      <nav className="space-y-2 p-3">
        {dashboardNav.map((item) => (
          <NavLink
            key={item.href}
            to={item.href}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-md px-3 py-2 ${
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-muted"
              }`
            }
          >
            <item.icon className="h-4 w-4" />

            <span>{item.title}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

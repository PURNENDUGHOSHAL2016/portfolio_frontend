import { Moon, LogOut } from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"

import { Button } from "@/components/ui/button"

import { useAppDispatch, useAppSelector } from "@/app/store/hooks"

import { logout } from "@/features/auth/authSlice"

import { useNavigate } from "react-router-dom"

export const DashboardHeader = () => {
  const dispatch = useAppDispatch()

  const navigate = useNavigate()

  const user = useAppSelector((state) => state.auth.user)

  const handleLogout = () => {
    dispatch(logout())

    navigate("/login")
  }

  return (
    <header className="flex h-16 items-center justify-between border-b px-4">
      <h2 className="font-semibold">Admin Panel</h2>

      <div className="flex items-center gap-3">
        <Button size="icon" variant="ghost">
          <Moon />
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="flex items-center gap-2">
              <Avatar>
                <AvatarFallback>
                  {user?.email?.charAt(0)?.toUpperCase() || "U"}
                </AvatarFallback>
              </Avatar>

              <span>{user?.email}</span>
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}

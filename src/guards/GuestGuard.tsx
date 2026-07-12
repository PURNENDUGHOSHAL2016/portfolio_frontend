import { Navigate } from "react-router-dom"
import { useAppSelector } from "@/app/store/hooks"

interface Props {
  children: React.ReactNode
}

export const GuestGuard = ({ children }: Props) => {
  const { isAuthenticated } = useAppSelector((state) => state.auth)

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  return children
}

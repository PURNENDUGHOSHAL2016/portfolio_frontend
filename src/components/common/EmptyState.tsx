import type { ReactNode } from "react"

import { FolderOpen } from "lucide-react"
import { Button } from "@/components/ui/button"

interface EmptyStateProps {
  title: string
  description: string
  icon?: ReactNode
  action?: {
    label: string
    onClick: () => void
  }
}

export const EmptyState = ({
  title,
  description,
  icon,
  action,
}: EmptyStateProps) => {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="bg-muted mb-6 flex h-20 w-20 items-center justify-center rounded-2xl">
        {icon ?? (
          <FolderOpen className="text-muted-foreground h-10 w-10" />
        )}
      </div>

      <h3 className="text-xl font-semibold">{title}</h3>

      <p className="text-muted-foreground mt-2 max-w-sm text-sm leading-relaxed">
        {description}
      </p>

      {action && (
        <Button
          className="mt-6"
          variant="outline"
          onClick={action.onClick}
        >
          {action.label}
        </Button>
      )}
    </div>
  )
}

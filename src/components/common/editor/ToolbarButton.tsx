import { Button } from "@/components/ui/button"
import type { LucideIcon } from "lucide-react"

interface ToolbarButtonProps {
  icon: LucideIcon
  active?: boolean
  disabled?: boolean
  onClick: () => void
}

export const ToolbarButton = ({
  icon: Icon,
  active = false,
  disabled = false,
  onClick,
}: ToolbarButtonProps) => {
  return (
    <Button
      type="button"
      size="icon"
      variant={active ? "default" : "outline"}
      disabled={disabled}
      onClick={onClick}
    >
      <Icon className="h-4 w-4" />
    </Button>
  )
}

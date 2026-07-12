import type { ReactNode } from "react"

import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface ContactCardProps {
  icon: ReactNode
  title: string
  value: string
  href?: string
  iconColor?: string
}

export const ContactCard = ({
  icon,
  title,
  value,
  href,
  iconColor = "text-primary bg-primary/10",
}: ContactCardProps) => {
  const content = (
    <div className="flex items-center gap-4">
      <div className={cn("rounded-xl p-3", iconColor)}>
        <span className="flex h-5 w-5 items-center justify-center">{icon}</span>
      </div>

      <div>
        <p className="text-xs font-medium text-muted-foreground">{title}</p>
        <p className="font-semibold">{value}</p>
      </div>
    </div>
  )

  const cardElement = (
    <Card className={cn("p-5 h-full", href && "hover:border-primary/30 hover:shadow-md transition-all duration-200 hover:-translate-y-0.5")}>
      {content}
    </Card>
  )

  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel="noopener noreferrer"
        className="block hover:no-underline h-full"
      >
        {cardElement}
      </a>
    )
  }

  return cardElement
}

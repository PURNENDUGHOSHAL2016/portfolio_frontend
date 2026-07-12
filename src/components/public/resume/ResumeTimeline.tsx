interface TimelineItem {
  title: string
  subtitle: string
  duration: string
  description?: string
}

interface ResumeTimelineProps {
  items: TimelineItem[]
}

export const ResumeTimeline = ({ items }: ResumeTimelineProps) => {
  return (
    <div className="space-y-0" role="list" aria-label="Timeline">
      {items.map((item, index) => (
        <div
          key={item.title}
          className="relative flex gap-6"
          role="listitem"
        >
          {/* Timeline track */}
          <div className="flex flex-col items-center">
            {/* Dot */}
            <div className="bg-primary border-background z-10 mt-1 h-4 w-4 shrink-0 rounded-full border-2 shadow-sm" />
            {/* Connector line */}
            {index < items.length - 1 && (
              <div className="bg-border mt-1 w-px flex-1" />
            )}
          </div>

          {/* Content */}
          <div className="pb-10">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <span className="bg-primary/10 text-primary rounded-full px-2.5 py-0.5 text-xs font-medium">
                {item.duration}
              </span>
            </div>

            <p className="text-muted-foreground mt-1 font-medium">
              {item.subtitle}
            </p>

            {item.description && (
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                {item.description}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

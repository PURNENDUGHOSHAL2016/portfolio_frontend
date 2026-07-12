interface SectionHeaderProps {
  label?: string
  title: string
  subtitle?: string
  centered?: boolean
  className?: string
}

/**
 * Reusable section header used across all public sections.
 * Replaces the repeated `mb-16 text-center` patterns.
 */
export const SectionHeader = ({
  label,
  title,
  subtitle,
  centered = true,
  className = "",
}: SectionHeaderProps) => {
  return (
    <div
      className={`mb-16 ${centered ? "text-center" : ""} animate-fade-in ${className}`}
    >
      {label && (
        <span className="text-primary mb-3 inline-block text-sm font-semibold tracking-widest uppercase">
          {label}
        </span>
      )}

      <h2 className="text-4xl font-bold tracking-tight lg:text-5xl">{title}</h2>

      {subtitle && (
        <p className="text-muted-foreground mx-auto mt-4 max-w-2xl text-lg leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  )
}

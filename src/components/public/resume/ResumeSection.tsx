interface ResumeSectionProps {
  title: string

  children: React.ReactNode
}

export const ResumeSection = ({ title, children }: ResumeSectionProps) => {
  return (
    <section className="space-y-6">
      <h2 className="text-3xl font-bold">{title}</h2>

      {children}
    </section>
  )
}

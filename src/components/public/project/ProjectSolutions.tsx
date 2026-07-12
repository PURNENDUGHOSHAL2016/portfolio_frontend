interface ProjectSolutionsProps {
  solutions: string[]
}

export const ProjectSolutions = ({ solutions }: ProjectSolutionsProps) => {
  return (
    <section className="space-y-8">
      <h2 className="text-3xl font-bold">Solutions</h2>

      <ul className="list-disc space-y-4 pl-6">
        {solutions.map((solution) => (
          <li key={solution} className="leading-7 text-muted-foreground">
            {solution}
          </li>
        ))}
      </ul>
    </section>
  )
}

interface Props {
  description: string
}

export const ProjectOverview = ({ description }: Props) => {
  return (
    <section className="space-y-6">
      <h2 className="text-3xl font-bold">Overview</h2>

      <p className="leading-8 text-muted-foreground">{description}</p>
    </section>
  )
}

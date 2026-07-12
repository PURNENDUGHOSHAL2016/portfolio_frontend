import { Card } from "@/components/ui/card"

interface ProjectMetricsProps {
  metrics: {
    label: string
    value: string
  }[]
}

export const ProjectMetrics = ({ metrics }: ProjectMetricsProps) => {
  return (
    <section className="space-y-8">
      <h2 className="text-3xl font-bold">Project Highlights</h2>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => (
          <Card key={metric.label} className="p-6 text-center">
            <h3 className="text-3xl font-bold text-primary">{metric.value}</h3>

            <p className="mt-2 text-muted-foreground">{metric.label}</p>
          </Card>
        ))}
      </div>
    </section>
  )
}

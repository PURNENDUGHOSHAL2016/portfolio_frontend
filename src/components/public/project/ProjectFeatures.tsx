import { CheckCircle2 } from "lucide-react"

interface Props {
  features: string[]
}

export const ProjectFeatures = ({ features }: Props) => {
  return (
    <section className="space-y-6">
      <h2 className="text-3xl font-bold">Features</h2>

      <div className="grid gap-4 md:grid-cols-2">
        {features.map((feature) => (
          <div key={feature} className="flex items-center gap-3">
            <CheckCircle2 className="text-green-500" />

            <span>{feature}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

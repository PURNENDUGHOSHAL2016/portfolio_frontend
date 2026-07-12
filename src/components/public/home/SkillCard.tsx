import { Card } from "@/components/ui/card"

interface SkillCardProps {
  name: string
}

export const SkillCard = ({ name }: SkillCardProps) => {
  return (
    <Card className="cursor-pointer p-4 text-center transition-all hover:-translate-y-1 hover:shadow-lg">
      <p className="font-medium">{name}</p>
    </Card>
  )
}

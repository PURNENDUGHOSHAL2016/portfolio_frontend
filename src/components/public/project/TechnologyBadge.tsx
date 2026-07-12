import { Badge } from "@/components/ui/badge"

interface Props {
  name: string
}

export const TechnologyBadge = ({ name }: Props) => {
  return <Badge>{name}</Badge>
}

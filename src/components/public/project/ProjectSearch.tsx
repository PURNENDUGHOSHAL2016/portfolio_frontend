import { SearchInput } from "@/components/common/SearchInput"

interface ProjectSearchProps {
  value: string
  onChange: (value: string) => void
}

export const ProjectSearch = ({ value, onChange }: ProjectSearchProps) => {
  return (
    <SearchInput
      id="project-search"
      value={value}
      onChange={onChange}
      placeholder="Search projects..."
    />
  )
}

import { SearchInput } from "@/components/common/SearchInput"

interface BlogSearchProps {
  value: string
  onChange: (value: string) => void
}

export const BlogSearch = ({ value, onChange }: BlogSearchProps) => {
  return (
    <SearchInput
      id="blog-search"
      value={value}
      onChange={onChange}
      placeholder="Search articles..."
    />
  )
}

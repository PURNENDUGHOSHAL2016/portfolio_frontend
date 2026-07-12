interface BlogContentProps {
  content: string
}

export const BlogContent = ({ content }: BlogContentProps) => {
  return (
    <article
      className="prose prose-neutral dark:prose-invert max-w-none"
      dangerouslySetInnerHTML={{
        __html: content,
      }}
    />
  )
}

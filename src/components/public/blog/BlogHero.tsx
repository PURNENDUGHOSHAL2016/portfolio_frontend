interface BlogHeroProps {
  title: string
  image: string
}

export const BlogHero = ({ title, image }: BlogHeroProps) => {
  return (
    <section className="space-y-8">
      <img
        src={image}
        alt={title}
        className="h-[500px] w-full rounded-xl object-cover"
      />

      <h1 className="text-5xl leading-tight font-bold">{title}</h1>
    </section>
  )
}

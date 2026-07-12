interface ProjectChallengesProps {
  challenges: string[]
}

export const ProjectChallenges = ({ challenges }: ProjectChallengesProps) => {
  return (
    <section className="space-y-8">
      <h2 className="text-3xl font-bold">Challenges</h2>

      <ul className="list-disc space-y-4 pl-6">
        {challenges.map((challenge) => (
          <li key={challenge} className="leading-7 text-muted-foreground">
            {challenge}
          </li>
        ))}
      </ul>
    </section>
  )
}

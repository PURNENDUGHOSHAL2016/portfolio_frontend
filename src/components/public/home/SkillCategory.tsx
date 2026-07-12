import { SkillCard } from "./SkillCard"

interface SkillCategoryProps {
  title: string
  skills: string[]
}

export const SkillCategory = ({ title, skills }: SkillCategoryProps) => {
  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-semibold">{title}</h3>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {skills.map((skill) => (
          <SkillCard key={skill} name={skill} />
        ))}
      </div>
    </div>
  )
}

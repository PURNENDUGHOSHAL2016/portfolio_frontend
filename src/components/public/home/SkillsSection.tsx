import { useState } from "react"
import { motion } from "framer-motion"
import { Code, Server, Database, Brain, Cpu } from "lucide-react"

import { SectionHeader } from "@/components/common/SectionHeader"
import { cn } from "@/lib/utils"

const skillCategories = [
  {
    id: "frontend",
    title: "Frontend Development",
    icon: Code,
    color: "from-blue-500 to-indigo-500",
    skills: [
      { name: "React.js", level: 90 },
      { name: "JavaScript", level: 90 },
      { name: "TypeScript", level: 70 },
      { name: "HTML/CSS", level: 95 },
      { name: "Material UI", level: 85 },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    icon: Server,
    color: "from-green-500 to-emerald-500",
    skills: [
      { name: "Node.js", level: 88 },
      { name: "Express.js", level: 88 },
      { name: "FastAPI", level: 60 },
      { name: "REST APIs", level: 90 },
      { name: "Redis", level: 70 },
    ],
  },
  {
    id: "database",
    title: "Database Architectures",
    icon: Database,
    color: "from-orange-500 to-amber-500",
    skills: [
      { name: "PostgreSQL", level: 85 },
      { name: "MongoDB", level: 82 },
      { name: "MySQL", level: 80 },
    ],
  },
  {
    id: "ai_ml",
    title: "AI & ML (Learning)",
    icon: Brain,
    color: "from-purple-500 to-violet-500",
    skills: [
      { name: "Python", level: 55 },
      { name: "OpenCV", level: 40 },
      { name: "PyTorch", level: 30 },
      { name: "LangChain", level: 35 },
      { name: "YOLOv8", level: 25 },
    ],
  },
  {
    id: "devops",
    title: "DevOps & Cloud",
    icon: Cpu,
    color: "from-cyan-500 to-sky-500",
    skills: [
      { name: "Git", level: 90 },
      { name: "GitHub Actions", level: 75 },
      { name: "Docker", level: 50 },
      { name: "Vercel", level: 85 },
    ],
  },
]

export const SkillsSection = () => {
  const [activeTab, setActiveTab] = useState(skillCategories[0].id)

  const activeCategory = skillCategories.find((c) => c.id === activeTab)!
  const IconComponent = activeCategory.icon

  return (
    <section className="bg-alternate border-y border-border py-24">
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeader
          label="Core Stack"
          title="Skills & Technologies"
          subtitle="My development toolkit and active learning roadmap as I transition into ML engineering."
        />

        {/* Tab Controls */}
        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {skillCategories.map((category) => {
            const TabIcon = category.icon
            return (
              <button
                key={category.id}
                onClick={() => setActiveTab(category.id)}
                className={cn(
                  "flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300",
                  activeTab === category.id
                    ? "bg-primary border-primary text-white shadow-lg shadow-indigo-500/25"
                    : "bg-card border-border text-muted-foreground hover:text-foreground hover:bg-muted"
                )}
                aria-pressed={activeTab === category.id}
              >
                <TabIcon className="h-4 w-4" />
                {category.title.split(" ")[0]}
              </button>
            )
          })}
        </div>

        {/* Tab Content Display */}
        <motion.div
          key={activeTab}
          className="glass-card hover:border-primary/20 border-border p-8 shadow-xl"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
        >
          <div className="mb-8 flex items-center gap-3 border-b border-border pb-4">
            <div className="bg-primary/10 flex h-10 w-10 items-center justify-center rounded-xl">
              <IconComponent className="text-primary h-5 w-5" />
            </div>
            <div>
              <h3 className="font-heading text-xl font-bold text-foreground">
                {activeCategory.title}
              </h3>
              <p className="text-muted-foreground text-xs font-medium">
                Proficiency index and core toolset
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {activeCategory.skills.map((skill, index) => (
              <div key={skill.name} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-foreground">{skill.name}</span>
                  <span className="text-muted-foreground font-mono font-medium">
                    {skill.level}%
                  </span>
                </div>

                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-950/80 p-0.5 border border-border/5">
                  <motion.div
                    className={cn(
                      "h-full rounded-full bg-gradient-to-r",
                      activeCategory.color === "from-blue-500 to-indigo-500"
                        ? "from-indigo-500 to-purple-500"
                        : activeCategory.color === "from-green-500 to-emerald-500"
                          ? "from-emerald-500 to-indigo-500"
                          : activeCategory.color === "from-orange-500 to-amber-500"
                            ? "from-amber-500 to-purple-500"
                            : activeCategory.color === "from-purple-500 to-violet-500"
                              ? "from-violet-500 to-indigo-500"
                              : "from-cyan-500 to-purple-500"
                    )}
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, ease: "easeOut", delay: index * 0.05 }}
                    role="progressbar"
                    aria-valuenow={skill.level}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={skill.name}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

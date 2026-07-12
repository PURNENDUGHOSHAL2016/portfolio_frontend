import { Briefcase, Code2, GraduationCap, Users } from "lucide-react"
import { motion } from "framer-motion"

import { SectionHeader } from "@/components/common/SectionHeader"

const stats = [
  { value: "500+", label: "Concurrent Users Served" },
  { value: "5+", label: "Production Apps Built" },
  { value: "150+", label: "DSA Problems Solved" },
  { value: "6 Mo", label: "AI Roadmap Progress" },
]

const timeline = [
  {
    role: "Software Engineer",
    company: "Four Pillars InfoTech India Pvt. Ltd.",
    duration: "2025 – Present",
    desc: "Developing MERN stack applications, REST APIs, and transitioning systems to Python/FastAPI backend components.",
    icon: Briefcase,
  },
  {
    role: "Web Development Intern",
    company: "99 Ideas",
    duration: "2024",
    desc: "Built features using React and Node.js for client e-commerce and portal websites.",
    icon: Code2,
  },
  {
    role: "Student Intern",
    company: "IBM (Remote)",
    duration: "2023",
    desc: "Acquired fundamental training on cloud technologies, APIs, and data engineering.",
    icon: Users,
  },
  {
    role: "B.Tech Computer Science & Engineering",
    company: "Supreme Knowledge Foundation Group of Institutions",
    duration: "2020 – 2024",
    desc: "Excelled in DSA, OOPs, DBMS, and laid strong analytical foundation for machine learning.",
    icon: GraduationCap,
  },
]

export const AboutSection = () => {
  return (
    <section className="container mx-auto px-4 py-24 sm:px-6">
      <SectionHeader
        label="Background"
        title="My Career & Roadmap"
        subtitle="A snapshot of my software engineering foundation and my pivot into artificial intelligence."
      />

      <div className="grid gap-16 lg:grid-cols-12">
        {/* Left Column — Profile & Stats */}
        <div className="space-y-8 lg:col-span-5">
          {/* Avatar Ring */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="from-primary to-secondary absolute -inset-1 rounded-full bg-gradient-to-br blur opacity-40 animate-pulse" />
              <div className="relative flex h-60 w-60 items-center justify-center rounded-full bg-slate-950 p-1 border border-indigo-500/20 overflow-hidden">
                <img
                  src="/profile.jpg"
                  alt="Purnendu Ghoshal Profile"
                  className="h-full w-full rounded-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = "none"
                    const fallback = e.currentTarget.nextElementSibling as HTMLElement
                    if (fallback) {
                      fallback.style.display = "flex"
                    }
                  }}
                />
                <div className="from-primary/30 to-secondary/10 flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br text-white" style={{ display: "none" }}>
                  <span className="font-heading text-5xl font-bold select-none text-gradient-hero">PG</span>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="glass-card hover:border-primary/40 p-5 text-center transition-all duration-300"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <p className="text-gradient-hero text-3xl font-bold tracking-tight">{stat.value}</p>
                <p className="text-muted-foreground mt-2 text-xs font-medium uppercase tracking-wider">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Column — Narrative & Timeline */}
        <div className="space-y-12 lg:col-span-7">
          {/* Career Story */}
          <div className="space-y-6 text-foreground text-base leading-relaxed">
            <p>
              Currently, I work as a <strong className="text-foreground font-semibold">Software Engineer at Four Pillars</strong>,
              building responsive user interfaces and highly performant REST APIs using React, Node.js, and Express.js. My experiences have taught me how to architect codebases that support high concurrency and clean maintenance boundaries.
            </p>
            <p>
              Driven by a deep interest in intelligence systems, I am actively <strong className="text-foreground font-semibold">transitioning into an AI Engineer role</strong>.
              I have been focusing my energy on Computer Vision, Python-centric service meshes (FastAPI), deep object detection frameworks (YOLOv8), and RAG knowledge assistants.
            </p>
            <p>
              To solidify this transition, my next immediate goal is to pursue an <strong className="text-foreground font-semibold">MSc in Artificial Intelligence in the UK</strong>.
              I intend to combine academic research with production-grade engineering to build the next generation of visual intelligence products.
            </p>
          </div>

          {/* Inline Timeline */}
          <div className="space-y-6">
            <h3 className="font-heading text-2xl font-bold text-foreground">Milestones</h3>
            <div className="space-y-6">
              {timeline.map((item, index) => {
                const Icon = item.icon
                return (
                  <motion.div
                    key={item.role + item.company}
                    className="relative flex gap-6"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    {/* Visual Connector Line */}
                    <div className="flex flex-col items-center">
                      <div className="border-primary/45 bg-background flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border shadow-sm">
                        <Icon className="text-primary h-5 w-5" />
                      </div>
                      {index < timeline.length - 1 && (
                        <div className="bg-primary/30 w-px flex-1 mt-2" />
                      )}
                    </div>

                    {/* Timeline text */}
                    <div className="pb-8">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-lg font-bold text-foreground">{item.role}</h4>
                        <span className="bg-primary/10 border border-primary/20 text-primary rounded-full px-2.5 py-0.5 text-xs font-semibold">
                          {item.duration}
                        </span>
                      </div>
                      <p className="text-primary text-sm font-medium mt-1">{item.company}</p>
                      <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

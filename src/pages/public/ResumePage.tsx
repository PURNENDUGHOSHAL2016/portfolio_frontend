import { SEO } from "@/components/common/SEO"
import { ResumeHero } from "@/components/public/resume/ResumeHero"
import { ResumeSection } from "@/components/public/resume/ResumeSection"
import { ResumeTimeline } from "@/components/public/resume/ResumeTimeline"

const experience = [
  {
    title: "Software Engineer",
    subtitle: "Four Pillars InfoTech India Pvt. Ltd.",
    duration: "2025 – Present",
    description:
      "Building scalable full-stack web applications using React, TypeScript, Node.js, and MongoDB. Contributing to enterprise software with clean architecture and modern development practices.",
  },
]

const education = [
  {
    title: "B.Tech Computer Science & Engineering",
    subtitle: "Supreme Knowledge Foundation Group of Institutions",
    duration: "2020 – 2024",
    description:
      "Graduated with a focus on software engineering, data structures, algorithms, and web technologies.",
  },
]

const skills = [
  {
    title: "Frontend Development",
    subtitle: "React, TypeScript, Redux Toolkit, Tailwind CSS, Shadcn UI",
    duration: "Core",
  },
  {
    title: "Backend Development",
    subtitle: "Node.js, Express.js, REST APIs, JWT, Mongoose",
    duration: "Core",
  },
  {
    title: "Database & Cloud",
    subtitle: "MongoDB, MySQL, Cloudinary, AWS, Render",
    duration: "Secondary",
  },
  {
    title: "Tools & DevOps",
    subtitle: "Git, GitHub, Docker, Linux, Postman, VS Code",
    duration: "Daily",
  },
]

export const ResumePage = () => {
  return (
    <>
      <SEO
        title="Resume"
        description="Professional resume of Purnendu Ghoshal — Software Engineer with experience in full-stack web development."
      />

      <div className="container mx-auto space-y-20 px-4 py-20 sm:px-6">
        <ResumeHero />

        <div className="grid gap-20 lg:grid-cols-2">
          <ResumeSection title="Experience">
            <ResumeTimeline items={experience} />
          </ResumeSection>

          <ResumeSection title="Education">
            <ResumeTimeline items={education} />
          </ResumeSection>
        </div>

        <ResumeSection title="Skills">
          <ResumeTimeline items={skills} />
        </ResumeSection>
      </div>
    </>
  )
}

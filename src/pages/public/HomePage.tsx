import { HeroSection } from "@/components/public/home/HeroSection"
import { AboutSection } from "@/components/public/home/AboutSection"
import { SkillsSection } from "@/components/public/home/SkillsSection"
import { RoadmapSection } from "@/components/public/home/RoadmapSection"
import { FeaturedProjects } from "@/components/public/project/FeaturedProjects"
import { LatestBlogs } from "@/components/public/blog/LatestBlogs"
import { ContactCTA } from "@/components/public/home/ContactCTA"
import { SEO } from "@/components/common/SEO"

export const HomePage = () => {
  return (
    <>
      <SEO
        title="Home"
        description="Portfolio of Purnendu Ghoshal — Full Stack Engineer transitioning to AI Engineer. Targets global software engineering roles and UK MSc AI."
      />

      <HeroSection />

      <AboutSection />

      <SkillsSection />

      <RoadmapSection />

      <FeaturedProjects />

      <LatestBlogs />

      <ContactCTA />
    </>
  )
}

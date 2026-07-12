import { Mail } from "lucide-react"
import { FaGithub, FaLinkedinIn, FaTwitter } from "react-icons/fa"

import { siteConfig } from "@/config/site"

const socials = [
  {
    icon: FaGithub,
    href: siteConfig.github,
    label: "GitHub",
  },
  {
    icon: FaLinkedinIn,
    href: siteConfig.linkedin,
    label: "LinkedIn",
  },
  {
    icon: FaTwitter,
    href: `https://twitter.com/${siteConfig.twitter.replace("@", "")}`,
    label: "Twitter",
  },
  {
    icon: Mail,
    href: `mailto:${siteConfig.email}`,
    label: "Email",
  },
]

export const HeroSocials = () => {
  return (
    <div className="flex items-center gap-3">
      <span className="text-muted-foreground text-sm font-medium">Follow me</span>

      <div className="bg-border h-px w-8" />

      <div className="flex gap-2">
        {socials.map((social) => {
          const Icon = social.icon

          return (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith("http") ? "_blank" : undefined}
              rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
              aria-label={social.label}
              title={social.label}
              className="text-muted-foreground hover:text-primary hover:bg-primary/10 flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-200 hover:scale-110 hover:border-primary/30 hover:shadow-sm"
            >
              <Icon className="h-4 w-4" />
            </a>
          )
        })}
      </div>
    </div>
  )
}

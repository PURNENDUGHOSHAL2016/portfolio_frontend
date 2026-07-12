import { Link } from "react-router-dom"
import { Mail } from "lucide-react"
import { FaGithub, FaLinkedinIn } from "react-icons/fa"

import { siteConfig } from "@/config/site"

const quickLinks = [
  { to: "/", label: "Home" },
  { to: "/projects", label: "Projects" },
  { to: "/blogs", label: "Blogs" },
  { to: "/contact", label: "Contact" },
  { to: "/resume", label: "Resume" },
]

const socialLinks = [
  {
    href: siteConfig.github,
    icon: FaGithub,
    label: "GitHub",
  },
  {
    href: siteConfig.linkedin,
    icon: FaLinkedinIn,
    label: "LinkedIn",
  },
  {
    href: `mailto:${siteConfig.email}`,
    icon: Mail,
    label: "Email",
  },
]

export const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t">
      {/* Top gradient accent */}
      <div className="from-primary/20 via-primary/5 h-px bg-gradient-to-r to-transparent" />

      <div className="container mx-auto px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-primary text-primary-foreground flex h-8 w-8 items-center justify-center rounded-lg text-sm font-bold">
                PG
              </div>
              <span className="text-lg font-bold">Purnendu Ghoshal</span>
            </div>

            <p className="text-muted-foreground max-w-xs text-sm leading-relaxed">
              Software Engineer & MERN Stack Developer building scalable web
              applications with clean architecture.
            </p>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="text-muted-foreground hover:text-primary hover:bg-primary/10 flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-200 hover:scale-110 hover:border-primary/30"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold tracking-wider uppercase">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-muted-foreground hover:text-primary text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold tracking-wider uppercase">
              Get in Touch
            </h3>
            <ul className="text-muted-foreground space-y-2 text-sm">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-primary transition-colors duration-200"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>{siteConfig.location}</li>
              <li>
                <span className="text-primary flex items-center gap-1.5">
                  <span className="bg-primary inline-block h-2 w-2 animate-pulse rounded-full" />
                  Available for opportunities
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-muted mt-10 flex flex-col items-center justify-between gap-4 border-t pt-6 sm:flex-row">
          <p className="text-muted-foreground text-sm">
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-muted-foreground text-sm">
            Built with React, TypeScript & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}

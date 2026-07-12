import { Mail, MapPin, Phone } from "lucide-react"
import { FaGithub, FaLinkedinIn } from "react-icons/fa"

import { ContactCard } from "./ContactCard"
import { siteConfig } from "@/config/site"
import { Badge } from "@/components/ui/badge"

const contactItems = [
  {
    icon: <Mail className="h-5 w-5" />,
    title: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    iconColor: "text-blue-600 dark:text-blue-400 bg-blue-500/10",
  },
  {
    icon: <Phone className="h-5 w-5" />,
    title: "Phone",
    value: "+91 XXXXX XXXXX",
    iconColor: "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10",
  },
  {
    icon: <MapPin className="h-5 w-5" />,
    title: "Location",
    value: siteConfig.location,
    iconColor: "text-amber-600 dark:text-amber-400 bg-amber-500/10",
  },
  {
    icon: <FaLinkedinIn className="h-5 w-5" />,
    title: "LinkedIn",
    value: "linkedin.com/in/purnendughoshal",
    href: siteConfig.linkedin,
    iconColor: "text-sky-600 dark:text-sky-400 bg-sky-500/10",
  },
  {
    icon: <FaGithub className="h-5 w-5" />,
    title: "GitHub",
    value: "github.com/PURNENDUGHOSHAL2016",
    href: siteConfig.github,
    iconColor: "text-purple-600 dark:text-purple-400 bg-purple-500/10",
  },
]

export const ContactInfo = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-4">
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Badge className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 font-semibold hover:bg-emerald-500/20 px-3 py-1">
            <span className="bg-emerald-500 h-1.5 w-1.5 animate-pulse rounded-full mr-1.5" />
            Open to Work
          </Badge>
        </div>
        
        <div>
          <h2 className="font-heading text-2xl font-bold text-foreground">Let's Connect</h2>
          <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
            I am open to software engineering roles, academic research discussions, and collaborations. Reach out through any channel.
          </p>
        </div>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 flex-1">
        {contactItems.map((item) => (
          <ContactCard
            key={item.title}
            icon={item.icon}
            title={item.title}
            value={item.value}
            href={item.href}
            iconColor={item.iconColor}
          />
        ))}
      </div>
    </div>
  )
}

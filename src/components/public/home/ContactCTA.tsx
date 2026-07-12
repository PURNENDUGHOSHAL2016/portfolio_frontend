import { Link } from "react-router-dom"
import { ArrowRight, Download, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"

export const ContactCTA = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-2xl">
          {/* Subtle background decoration */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="from-primary/10 absolute -top-20 -right-20 h-64 w-64 rounded-full bg-gradient-to-br to-transparent blur-3xl" />
            <div className="from-secondary/10 absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-gradient-to-tr to-transparent blur-3xl" />
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, var(--primary) 1.5px, transparent 0)",
                backgroundSize: "24px 24px",
              }}
            />
          </div>

          {/* Content */}
          <div className="relative px-4 py-16 text-center sm:px-12 lg:px-20 z-10">
            <div className="mb-6 flex justify-center">
              <div className="flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
                <Sparkles className="h-4 w-4" />
                Open to Work
              </div>
            </div>

            <h2 className="text-4xl font-bold leading-tight lg:text-5xl text-foreground">
              Ready to build something{" "}
              <span className="text-gradient-hero">amazing together?</span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              I'm currently available for freelance work, full-time
              opportunities, and exciting collaborations. Let's discuss your next
              project and bring your ideas to life.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto gap-2 bg-primary text-primary-foreground hover:bg-primary-hover shadow-lg shadow-indigo-500/20"
              >
                <Link to="/contact">
                  Contact Me
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="w-full sm:w-auto gap-2 border-primary text-primary hover:bg-[#1E0A4A] hover:text-[#C4B5FD]"
              >
                <Link to="/resume">
                  <Download className="h-4 w-4" />
                  Download Resume
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

import { Link } from "react-router-dom"
import { TypeAnimation } from "react-type-animation"
import { motion } from "framer-motion"
import { ArrowRight, Download, ChevronDown } from "lucide-react"

import { Button } from "@/components/ui/button"

const codeLines = [
  [
    { text: "class ", className: "text-[#7C3AED] font-semibold" },
    { text: "AIEngineer", className: "text-[#C4B5FD] font-semibold" },
    { text: ":", className: "text-slate-300" }
  ],
  [
    { text: "    def ", className: "text-[#7C3AED] font-semibold" },
    { text: "__init__", className: "text-cyan-400 font-semibold" },
    { text: "(self):", className: "text-slate-300" }
  ],
  [
    { text: "        self.", className: "text-slate-400" },
    { text: "name", className: "text-[#C4B5FD]" },
    { text: " = ", className: "text-slate-300" },
    { text: '"Purnendu Ghoshal"', className: "text-emerald-400" }
  ],
  [
    { text: "        self.", className: "text-slate-400" },
    { text: "role", className: "text-[#C4B5FD]" },
    { text: " = ", className: "text-slate-300" },
    { text: '"Full Stack to AI"', className: "text-emerald-400" }
  ],
  [
    { text: "        self.", className: "text-slate-400" },
    { text: "skills", className: "text-[#C4B5FD]" },
    { text: " = [", className: "text-slate-300" },
    { text: '"Python"', className: "text-emerald-400" },
    { text: ", ", className: "text-slate-300" },
    { text: '"OpenCV"', className: "text-emerald-400" },
    { text: ", ", className: "text-slate-300" },
    { text: '"YOLOv8"', className: "text-emerald-400" },
    { text: ", ", className: "text-slate-300" },
    { text: '"React"', className: "text-emerald-400" },
    { text: ", ", className: "text-slate-300" },
    { text: '"Node"', className: "text-emerald-400" },
    { text: "]", className: "text-slate-300" }
  ],
  [
    { text: "        self.", className: "text-slate-400" },
    { text: "target", className: "text-[#C4B5FD]" },
    { text: " = ", className: "text-slate-300" },
    { text: '"UK MSc AI & Global Roles"', className: "text-emerald-400" }
  ],
  [],
  [
    { text: "    def ", className: "text-[#7C3AED] font-semibold" },
    { text: "current_focus", className: "text-cyan-400" },
    { text: "(self):", className: "text-slate-300" }
  ],
  [
    { text: "        return ", className: "text-[#7C3AED]" },
    { text: '"Computer Vision & RAG Apps"', className: "text-emerald-400" }
  ],
  [],
  [
    { text: "    def ", className: "text-[#7C3AED] font-semibold" },
    { text: "execute_transition", className: "text-cyan-400" },
    { text: "(self):", className: "text-slate-300" }
  ],
  [
    { text: "        print", className: "text-cyan-400 font-semibold" },
    { text: "(", className: "text-slate-300" },
    { text: '"Optimizing algorithms... Done."', className: "text-emerald-400" },
    { text: ")", className: "text-slate-300" }
  ]
]

export const HeroSection = () => {
  return (
    <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden pt-20 pb-8">
      {/* Background decoration */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        {/* Orbs */}
        <div className="from-primary/20 absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-gradient-to-br to-transparent blur-3xl" />
        <div className="from-secondary/15 absolute -bottom-20 -left-20 h-[500px] w-[500px] rounded-full bg-gradient-to-tr to-transparent blur-3xl" />
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #8B5CF6 1.5px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="container mx-auto px-4 py-8 sm:px-6 lg:py-12">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Content */}
          <motion.div
            className="space-y-8 lg:col-span-7"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Availability badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-sm font-medium text-emerald-600 dark:text-emerald-400">
              <span className="bg-emerald-500 h-2 w-2 animate-pulse rounded-full" />
              AI Transition Roadmap Active
            </div>

            <div className="space-y-4">
              <p className="font-heading text-sm font-semibold tracking-wider text-primary uppercase">
                Bridging Web & Intelligence
              </p>

              <h1 className="font-heading text-4xl leading-none font-bold tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
                Purnendu <span className="text-gradient-hero">Ghoshal</span>
              </h1>

              <div className="h-12 sm:h-16">
                <TypeAnimation
                  sequence={[
                    "Full Stack Engineer",
                    2000,
                    "AI Engineer (In Progress)",
                    2000,
                    "Computer Vision Builder",
                    2000,
                    "MSc AI Applicant — UK",
                    2000,
                  ]}
                  wrapper="h2"
                  cursor={true}
                  repeat={Infinity}
                  className="font-heading text-2xl font-bold text-primary sm:text-3xl lg:text-4xl"
                />
              </div>
            </div>

            <p className="text-muted-foreground max-w-xl text-lg leading-relaxed">
              Full Stack Engineer specializing in scaling systems, now transitioning
              to Computer Vision and AI. Building platforms for global impact.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button
                asChild
                size="lg"
                className="glow-btn group gap-2 bg-primary text-primary-foreground hover:bg-primary-hover"
              >
                <Link to="/projects">
                  View Projects
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="gap-2 border-primary text-primary hover:bg-[#1E0A4A]"
              >
                <Link to="/resume">
                  <Download className="h-4 w-4" />
                  Download CV
                </Link>
              </Button>
            </div>
          </motion.div>

          {/* Right Code Block */}
          <motion.div
            className="lg:col-span-5 w-full min-w-0 overflow-hidden"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="rounded-xl border border-indigo-500/20 bg-[#0A0A18] overflow-hidden shadow-2xl animate-float-slow">
              {/* Window Controls */}
              <div className="flex items-center justify-between border-b border-indigo-500/10 bg-[#08081A] px-4 py-3">
                <div className="flex gap-1.5">
                  <span className="h-3.5 w-3.5 rounded-full bg-rose-500/80" />
                  <span className="h-3.5 w-3.5 rounded-full bg-amber-500/80" />
                  <span className="h-3.5 w-3.5 rounded-full bg-emerald-500/80" />
                </div>
                <span className="font-mono text-xs text-muted-foreground">ai_transition.py</span>
              </div>

              {/* Code */}
              <pre className="overflow-x-auto w-full max-w-full p-4 md:p-5 font-mono text-[11px] md:text-sm leading-relaxed bg-[#0A0A18] text-indigo-200">
                <code>
                  {codeLines.map((line, index) => (
                    <div key={index} className="flex items-start">
                      <span className="w-8 shrink-0 select-none pr-3 text-right text-muted-foreground/30 text-xs">
                        {index + 1}
                      </span>
                      <span className="whitespace-pre">
                        {line.map((token, tIndex) => (
                          <span key={tIndex} className={token.className}>
                            {token.text}
                          </span>
                        ))}
                      </span>
                    </div>
                  ))}
                </code>
              </pre>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="text-muted-foreground h-6 w-6" />
      </div>
    </section>
  )
}

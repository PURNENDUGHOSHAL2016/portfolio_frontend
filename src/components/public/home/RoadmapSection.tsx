import { motion } from "framer-motion"
import { CheckCircle2, PlayCircle, HelpCircle } from "lucide-react"

import { SectionHeader } from "@/components/common/SectionHeader"
import { cn } from "@/lib/utils"

const roadmapItems = [
  {
    month: "Month 1",
    title: "JavaScript & React Core",
    status: "completed",
    desc: "Advanced JS architectures, React state optimizations, Custom Hooks, Redux Toolkit, and performance tuning.",
  },
  {
    month: "Month 2",
    title: "Python & FastAPI Backend",
    status: "completed",
    desc: "REST APIs, asynchronous task processing, database queries optimization, and testing with Pytest.",
  },
  {
    month: "Month 3",
    title: "Machine Learning & OpenCV",
    status: "in-progress",
    desc: "Computer Vision algorithms, image segmentation, object detection models (YOLOv8), and edge deployments.",
  },
  {
    month: "Month 4",
    title: "Deep Learning & LLMs",
    status: "upcoming",
    desc: "PyTorch neural architectures, LangChain orchestration, vector databases (ChromaDB), and RAG integrations.",
  },
  {
    month: "Month 5",
    title: "Docker & System Design",
    status: "upcoming",
    desc: "Microservices containerization, API gateways, system scalability, caching architectures, and AWS cloud basics.",
  },
  {
    month: "Month 6",
    title: "Research & Interview Prep",
    status: "upcoming",
    desc: "MSc AI UK application portfolio refinements, algorithmic DSA target challenge (150+ problems), and mock drills.",
  },
]

export const RoadmapSection = () => {
  return (
    <section className="bg-background py-24">
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeader
          label="Learning Timeline"
          title="6-Month AI Transition Roadmap"
          subtitle="A structured technical roadmap mapping my transition from core application building to machine learning."
        />

        <div className="relative mx-auto max-w-4xl">
          {/* Center connector line */}
          <div aria-hidden="true" className="border-primary/30 absolute left-4 top-2 bottom-2 w-0.5 md:left-1/2 md:-translate-x-1/2 border-l" />

          <div className="space-y-12">
            {roadmapItems.map((item, index) => {
              const isEven = index % 2 === 0
              const isCompleted = item.status === "completed"
              const isInProgress = item.status === "in-progress"

              return (
                <motion.div
                  key={item.month}
                  className={cn(
                    "relative flex flex-col md:flex-row md:items-center",
                    isEven ? "md:justify-start" : "md:justify-end"
                  )}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  {/* Visual Node Dot */}
                  <div
                    className={cn(
                      "absolute left-4 top-1 z-10 flex h-6.5 w-6.5 -translate-x-1/2 items-center justify-center rounded-full border shadow-sm md:left-1/2",
                      isCompleted
                        ? "bg-emerald-500/20 border-emerald-500 text-emerald-400"
                        : isInProgress
                          ? "bg-indigo-500/20 border-indigo-500 text-indigo-400 animate-pulse"
                          : "bg-card border-border text-muted-foreground"
                    )}
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="h-4.5 w-4.5" />
                    ) : isInProgress ? (
                      <PlayCircle className="h-4.5 w-4.5" />
                    ) : (
                      <HelpCircle className="h-4.5 w-4.5" />
                    )}
                  </div>

                  {/* Card wrapper */}
                  <div
                    className={cn(
                      "w-full pl-12 md:w-[calc(50%-2rem)] md:pl-0",
                      isEven ? "md:pr-8 md:text-right" : "md:pl-8 md:text-left"
                    )}
                  >
                    <div className="glass-card hover:border-primary/25 p-6 shadow-md transition-all duration-300">
                      <div
                        className={cn(
                          "flex items-center gap-2 mb-2 justify-start",
                          isEven ? "md:justify-end" : "md:justify-start"
                        )}
                      >
                        <span className="font-mono text-xs font-bold text-primary">
                          {item.month}
                        </span>
                        <span
                          className={cn(
                            "rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
                            isCompleted
                              ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                              : isInProgress
                                ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                                : "bg-muted text-foreground font-bold border border-border"
                          )}
                        >
                          {item.status}
                        </span>
                      </div>

                      <h3 className="font-heading text-lg font-bold text-foreground">
                        {item.title}
                      </h3>

                      <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

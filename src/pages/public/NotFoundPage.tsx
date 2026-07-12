import { Link } from "react-router-dom"
import { ArrowLeft, Home, Mail } from "lucide-react"

import { Button } from "@/components/ui/button"
import { SEO } from "@/components/common/SEO"

export const NotFoundPage = () => {
  return (
    <>
      <SEO
        title="404 — Page Not Found"
        description="The page you're looking for doesn't exist."
      />

      <div className="relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center overflow-hidden px-6 py-24 text-center">
        {/* Decorative background 404 text */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <span className="select-none text-[20vw] font-black text-muted/40 dark:text-muted/20 leading-none">
            404
          </span>
        </div>

        {/* Content */}
        <div className="relative z-10 space-y-6 animate-slide-up">
          <div className="bg-primary/10 mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-2xl">
            <span className="text-3xl">🔍</span>
          </div>

          <div className="space-y-2">
            <h1 className="text-4xl font-bold lg:text-5xl">Page Not Found</h1>
            <p className="text-muted-foreground mx-auto max-w-md text-lg">
              Oops! The page you're looking for has moved, been deleted, or
              never existed.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild className="gap-2">
              <Link to="/">
                <Home className="h-4 w-4" />
                Back to Home
              </Link>
            </Button>

            <Button asChild variant="outline" className="gap-2">
              <Link to="/projects">
                <ArrowLeft className="h-4 w-4" />
                View Projects
              </Link>
            </Button>

            <Button asChild variant="ghost" className="gap-2">
              <Link to="/contact">
                <Mail className="h-4 w-4" />
                Contact Me
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}

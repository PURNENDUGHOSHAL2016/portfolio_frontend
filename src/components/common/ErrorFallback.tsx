import type { FallbackProps } from "react-error-boundary"
import { AlertTriangle, Home, RefreshCcw } from "lucide-react"
import { Link } from "react-router-dom"

import { Button } from "@/components/ui/button"

export const ErrorFallback = ({ error, resetErrorBoundary }: FallbackProps) => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <div className="bg-destructive/10 mb-6 flex h-20 w-20 items-center justify-center rounded-2xl">
        <AlertTriangle className="text-destructive h-10 w-10" />
      </div>

      <h1 className="text-3xl font-bold">Something went wrong</h1>

      <p className="text-muted-foreground mt-4 max-w-md text-sm leading-relaxed">
        {error instanceof Error
          ? error.message
          : "An unexpected error occurred. Please try refreshing the page."}
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button
          onClick={resetErrorBoundary}
          className="gap-2"
        >
          <RefreshCcw className="h-4 w-4" />
          Try Again
        </Button>

        <Button variant="outline" asChild className="gap-2">
          <Link to="/">
            <Home className="h-4 w-4" />
            Back to Home
          </Link>
        </Button>
      </div>
    </div>
  )
}

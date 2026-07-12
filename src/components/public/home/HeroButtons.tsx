import { Link } from "react-router-dom"
import { ArrowRight, Download } from "lucide-react"
import { Button } from "@/components/ui/button"

export const HeroButtons = () => {
  return (
    <div className="flex flex-wrap gap-3">
      <Button asChild size="lg" className="group gap-2 shadow-lg shadow-primary/25">
        <Link to="/projects">
          View Projects
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </Button>

      <Button asChild size="lg" variant="outline" className="gap-2">
        <Link to="/resume">
          <Download className="h-4 w-4" />
          Download Resume
        </Link>
      </Button>
    </div>
  )
}

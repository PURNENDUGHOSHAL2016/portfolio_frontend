import { Download } from "lucide-react"

import { Button } from "@/components/ui/button"

export const DownloadResume = () => {
  return (
    <div className="flex flex-col items-center gap-2">
      <Button
        asChild
        size="lg"
        className="gap-2 shadow-lg shadow-primary/20"
      >
        <a
          href="/resume.pdf"
          download="Purnendu_Ghoshal_Resume.pdf"
          aria-label="Download Purnendu Ghoshal's Resume as PDF"
        >
          <Download className="h-5 w-5" />
          Download Resume
        </a>
      </Button>
      <p className="text-muted-foreground text-xs">PDF format • Updated 2025</p>
    </div>
  )
}

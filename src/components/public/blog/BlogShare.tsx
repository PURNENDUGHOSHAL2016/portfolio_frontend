import { Link2 } from "lucide-react"
import { FaLinkedinIn, FaTwitter } from "react-icons/fa"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"

interface BlogShareProps {
  title?: string
}

export const BlogShare = ({ title }: BlogShareProps) => {
  const currentUrl = typeof window !== "undefined" ? window.location.href : ""
  const encodedUrl = encodeURIComponent(currentUrl)
  const encodedTitle = encodeURIComponent(title ?? "Check out this article")

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl)
      toast.success("Link copied to clipboard!")
    } catch {
      toast.error("Failed to copy link. Please copy the URL manually.")
    }
  }

  return (
    <div className="rounded-2xl border bg-muted/30 p-6">
      <p className="mb-4 font-semibold">Share this article</p>

      <div className="flex flex-wrap gap-3">
        <Button
          variant="outline"
          size="sm"
          className="gap-2"
          onClick={handleCopyLink}
          aria-label="Copy link to clipboard"
        >
          <Link2 className="h-4 w-4" />
          Copy Link
        </Button>

        <Button
          variant="outline"
          size="sm"
          className="gap-2"
          asChild
        >
          <a
            href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on Twitter"
          >
            <FaTwitter className="h-4 w-4" />
            Twitter
          </a>
        </Button>

        <Button
          variant="outline"
          size="sm"
          className="gap-2"
          asChild
        >
          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on LinkedIn"
          >
            <FaLinkedinIn className="h-4 w-4" />
            LinkedIn
          </a>
        </Button>
      </div>
    </div>
  )
}

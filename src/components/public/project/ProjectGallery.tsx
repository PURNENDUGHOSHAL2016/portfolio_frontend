import { useState } from "react"
import { X, ZoomIn } from "lucide-react"

interface ProjectGalleryProps {
  images: string[]
  title?: string
}

export const ProjectGallery = ({ images, title = "Project" }: ProjectGalleryProps) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  if (!images || images.length === 0) return null

  const closeLightbox = () => setLightboxIndex(null)

  return (
    <section className="space-y-6" aria-label="Project Gallery">
      <h2 className="text-3xl font-bold">Gallery</h2>

      <div className="grid gap-4 sm:grid-cols-2">
        {images.map((image, index) => (
          <button
            key={image}
            onClick={() => setLightboxIndex(index)}
            className="group relative overflow-hidden rounded-xl border focus-visible:outline-2 focus-visible:outline-primary"
            aria-label={`${title} screenshot ${index + 1} of ${images.length} — click to enlarge`}
          >
            <img
              src={image}
              alt={`${title} screenshot ${index + 1}`}
              className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <ZoomIn className="h-8 w-8 text-white" />
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
        >
          <button
            className="absolute top-4 right-4 text-white/80 hover:text-white"
            onClick={closeLightbox}
            aria-label="Close lightbox"
          >
            <X className="h-8 w-8" />
          </button>

          <img
            src={images[lightboxIndex]}
            alt={`${title} screenshot ${lightboxIndex + 1}`}
            className="max-h-[85vh] max-w-[90vw] rounded-xl object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />

          <p className="absolute bottom-4 text-white/60 text-sm">
            {lightboxIndex + 1} / {images.length}
          </p>
        </div>
      )}
    </section>
  )
}

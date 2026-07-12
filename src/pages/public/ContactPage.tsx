import { SEO } from "@/components/common/SEO"
import { ContactForm } from "@/components/public/contact/ContactForm"
import { ContactInfo } from "@/components/public/contact/ContactInfo"

export const ContactPage = () => {
  return (
    <>
      <SEO
        title="Contact"
        description="Get in touch with Purnendu Ghoshal — available for freelance projects, full-time roles, and exciting collaborations."
      />

      <div className="container mx-auto space-y-10 px-4 py-24 sm:px-6">
        <div className="animate-slide-up">
          <span className="text-primary mb-3 inline-block text-sm font-semibold tracking-widest uppercase">
            Get in Touch
          </span>
          <h1 className="text-5xl font-bold tracking-tight">Contact Me</h1>
          <p className="text-muted-foreground mt-4 max-w-none text-lg">
            I'd love to hear about your project, opportunity, or just have a chat about tech. Fill out the form and I'll get back to you soon.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2 items-stretch">
          <div className="h-full">
            <ContactForm />
          </div>

          <div className="h-full">
            <ContactInfo />
          </div>
        </div>
      </div>
    </>
  )
}

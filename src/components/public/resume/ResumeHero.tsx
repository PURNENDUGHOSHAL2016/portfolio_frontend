import { DownloadResume } from "./DownloadResume"

export const ResumeHero = () => {
  return (
    <section className="space-y-8 text-center">
      <h1 className="text-5xl font-bold">Resume</h1>

      <p className="mx-auto max-w-2xl text-muted-foreground">
        Download my latest resume or explore my professional experience below.
      </p>

      <DownloadResume />
    </section>
  )
}

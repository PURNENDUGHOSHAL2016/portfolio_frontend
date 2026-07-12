import { Helmet } from "react-helmet-async"
import { siteConfig } from "@/config/site"

interface SEOProps {
  title?: string
  description?: string
  image?: string
  url?: string
  keywords?: string[]
  type?: "website" | "article"
}

export const SEO = ({
  title,
  description,
  image,
  url,
  keywords,
  type = "website",
}: SEOProps) => {
  const seoTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.title
  const seoDescription = description ?? siteConfig.description
  const seoImage = image ?? `${siteConfig.url}${siteConfig.image}`
  const seoUrl = url ?? siteConfig.url
  const seoKeywords = keywords ?? siteConfig.keywords

  return (
    <Helmet>
      <title>{seoTitle}</title>

      <meta name="description" content={seoDescription} />
      <meta name="keywords" content={seoKeywords.join(", ")} />
      <meta name="author" content={siteConfig.author} />
      <link rel="canonical" href={seoUrl} />

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={seoTitle} />
      <meta property="og:description" content={seoDescription} />
      <meta property="og:image" content={seoImage} />
      <meta property="og:url" content={seoUrl} />
      <meta property="og:site_name" content={siteConfig.name} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content={siteConfig.twitter} />
      <meta name="twitter:creator" content={siteConfig.twitter} />
      <meta name="twitter:title" content={seoTitle} />
      <meta name="twitter:description" content={seoDescription} />
      <meta name="twitter:image" content={seoImage} />
    </Helmet>
  )
}

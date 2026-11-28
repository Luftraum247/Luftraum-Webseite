import { withOpinlyConfig } from "@opinly/next"

/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "hebbkx1anhila5yf.public.blob.vercel-storage.com",
      },
    ],
  },
}

// Opinly: Blog unter /blog, Beitragsbilder kommen über /blog-bilder vom Opinly-CDN.
export default withOpinlyConfig({
  blogPath: "/blog",
  imagesPath: "/blog-bilder",
  companyName: "Luftraum247",
  cdnNamespace: "UXyMDxCLEdqj_wLaxROxZ",
  siteUrl: "https://www.luftraum247.de",
})(nextConfig)

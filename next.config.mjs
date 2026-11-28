import { withOpinlyConfig } from "@opinly/next"

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Sicherheits-Header für alle Seiten
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'" },
        ],
      },
    ]
  },
  poweredByHeader: false,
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

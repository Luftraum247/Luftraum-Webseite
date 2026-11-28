import type { MetadataRoute } from "next"
import { buildSitemapEntries } from "@opinly/shared"
import { getOpinly, hasOpinlyKey, blogConfig } from "@/lib/opinly"

// Wird stündlich neu erzeugt; der Opinly-Webhook aktualisiert sie zusätzlich sofort.
export const revalidate = 3600

// Blogbeiträge aus Opinly. Fehlt der Schlüssel oder ist Opinly nicht erreichbar,
// bleibt die Sitemap trotzdem gültig, nur ohne Blog.
async function blogEntries(): Promise<MetadataRoute.Sitemap> {
  if (!hasOpinlyKey) return []
  try {
    const routes = await getOpinly().routes()
    return buildSitemapEntries(routes, blogConfig).map((e) => ({
      url: e.url,
      lastModified: e.lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    }))
  } catch {
    return []
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://www.luftraum247.de"

  // Impressum, Datenschutz, AGB, Compliance und Widerruf sind auf "noindex" gesetzt
  // und gehören deshalb nicht in die Sitemap.
  const pages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/dienstleistungen`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/ueber-uns`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/kontakt`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/projekte`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/pv-thermografie`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/dachinspektion-drohne`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/drohnenvermessung`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/indoor-inspektion`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/preise`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
  ]

  return [...pages, ...(await blogEntries())]
}

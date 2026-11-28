import { createOpinlyClient } from "@opinly/backend"
import { opinlyConfig } from "@opinly/next"

// Ohne API-Schlüssel (z. B. lokal oder bevor er in Vercel eingetragen ist)
// soll die Website trotzdem bauen und laufen. Der Blog ist dann einfach leer.
export const hasOpinlyKey = Boolean(process.env.OPINLY_API_KEY)

// Alle Abrufe werden mit dem Tag "opinly" zwischengespeichert. Der Webhook unter
// /api/opinly leert diesen Speicher sofort; ohne Webhook wird er spätestens nach einer Stunde erneuert.
// Der Client wird erst beim ersten Abruf erzeugt, weil er ohne Schlüssel sofort abbricht.
let client: ReturnType<typeof createOpinlyClient> | undefined
export const getOpinly = () =>
  (client ??= createOpinlyClient({
    fetch: (input, init) =>
      fetch(input, {
        ...init,
        cache: "force-cache",
        next: { tags: ["opinly"], revalidate: 3600 },
      }),
  }))

export const blogConfig = {
  imagesPrefix: opinlyConfig.imagesPrefix,
  siteUrl: opinlyConfig.siteUrl,
  blogPrefix: opinlyConfig.blogPrefix,
  siteName: opinlyConfig.siteName,
  categoryPrefix: opinlyConfig.categoryPrefix,
  authorPrefix: opinlyConfig.authorPrefix,
  tagPrefix: opinlyConfig.tagPrefix,
}

export const formatDatum = (iso: string) =>
  new Date(iso).toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" })

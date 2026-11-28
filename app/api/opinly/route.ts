import { revalidatePath, revalidateTag } from "next/cache"
import { Webhook } from "svix"
import type { OpinlyWebhookEvent } from "@opinly/backend"
import { opinlyConfig } from "@opinly/next"

// Opinly ruft diese Adresse auf, wenn ein Beitrag erscheint oder sich ändert.
// Dann wird der Zwischenspeicher geleert, damit der Beitrag sofort sichtbar ist.
export async function POST(req: Request) {
  const secret = process.env.OPINLY_WEBHOOK_SIGNING_SECRET
  if (!secret) return new Response("Webhook nicht eingerichtet", { status: 503 })

  const id = req.headers.get("svix-id")
  const timestamp = req.headers.get("svix-timestamp")
  const signature = req.headers.get("svix-signature")
  if (!id || !timestamp || !signature) return new Response("Fehlende Signatur", { status: 400 })

  const body = await req.text()
  let event: OpinlyWebhookEvent
  try {
    event = new Webhook(secret).verify(body, {
      "svix-id": id,
      "svix-timestamp": timestamp,
      "svix-signature": signature,
    }) as unknown as OpinlyWebhookEvent
  } catch {
    return new Response("Ungültige Signatur", { status: 400 })
  }

  if (event.type !== "content.routes-changed") return new Response("ignoriert", { status: 200 })

  // Next 15: revalidateTag hat nur ein Argument.
  revalidateTag("opinly")

  const blog = opinlyConfig.blogPrefix || "/blog"
  const prefix = {
    category: opinlyConfig.categoryPrefix ?? "category",
    author: opinlyConfig.authorPrefix ?? "authors",
    tag: opinlyConfig.tagPrefix ?? "tag",
  }
  const join = (...parts: string[]) => "/" + parts.filter(Boolean).join("/").replace(/^\/+/, "")

  for (const change of event.data.changed) {
    switch (change.type) {
      case "post":
        revalidatePath(join(blog, change.slug))
        break
      case "category":
        revalidatePath(join(blog, prefix.category, change.slug))
        break
      case "author":
        revalidatePath(join(blog, prefix.author, change.slug))
        break
      case "tag":
        revalidatePath(join(blog, prefix.tag, change.slug))
        break
      case "home":
        revalidatePath(blog)
        revalidatePath("/sitemap.xml")
        break
    }
  }
  return Response.json({ ok: true })
}

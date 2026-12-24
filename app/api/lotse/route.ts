import Anthropic from "@anthropic-ai/sdk"
import { LOTSE_SYSTEM } from "@/lib/lotse-wissen"

// „Lotse“: KI-Assistent der Website. Der Browser schickt den Gesprächsverlauf
// hierher, der Server fragt Claude und reicht nur den Antworttext zurück.
// Der API-Schlüssel (ANTHROPIC_API_KEY in Vercel) verlässt den Server nie.
export const runtime = "nodejs"
export const maxDuration = 60

const MODELL = "claude-opus-5-6"

// Grenzen gegen Missbrauch: Die Adresse ist öffentlich und jede Frage kostet Geld.
const MAX_NACHRICHTEN = 16
const MAX_ZEICHEN = 1500
// Eigene Antworten dürfen länger sein. Im Verlauf werden sie gekürzt statt abgelehnt,
// sonst wäre das Gespräch nach einer langen Antwort blockiert.
const MAX_ZEICHEN_ANTWORT = 4000
const ANFRAGEN_PRO_FENSTER = 12
const FENSTER_MS = 5 * 60 * 1000

const ABLEHNUNG =
  "Dabei kann ich leider nicht helfen. Gern beantworte ich Fragen zu unseren Drohnen-Leistungen, Preisen und zum Ablauf."
const UEBERLASTET =
  "Gerade sind sehr viele Anfragen unterwegs. Bitte versuchen Sie es in ein paar Minuten erneut oder schreiben Sie uns über /kontakt#kontaktformular."
const STOERUNG =
  "Entschuldigung, gerade ist ein technischer Fehler aufgetreten. Sie erreichen uns direkt über /kontakt#kontaktformular oder per E-Mail an info@luftraum247.de."

type Nachricht = { role: "user" | "assistant"; content: string }

// Einfache Bremse pro IP-Adresse. Sie gilt je Server-Instanz und ist damit nur
// ein Grundschutz; die harte Kostengrenze wird in der Claude Console gesetzt.
const zugriffe = new Map<string, number[]>()

function zuVieleAnfragen(ip: string): boolean {
  const jetzt = Date.now()
  const letzte = (zugriffe.get(ip) ?? []).filter((t) => jetzt - t < FENSTER_MS)
  if (letzte.length >= ANFRAGEN_PRO_FENSTER) {
    zugriffe.set(ip, letzte)
    return true
  }
  letzte.push(jetzt)
  zugriffe.set(ip, letzte)
  if (zugriffe.size > 5000) zugriffe.clear()
  return false
}

function leseNachrichten(daten: unknown): Nachricht[] | null {
  const liste = (daten as { messages?: unknown })?.messages
  if (!Array.isArray(liste) || liste.length === 0 || liste.length > 40) return null

  const nachrichten: Nachricht[] = []
  for (const eintrag of liste) {
    const role = (eintrag as Nachricht)?.role
    const content = (eintrag as Nachricht)?.content
    if (role !== "user" && role !== "assistant") return null
    if (typeof content !== "string") return null
    const text = role === "assistant" ? content.trim().slice(0, MAX_ZEICHEN_ANTWORT).trim() : content.trim()
    if (!text || (role === "user" && text.length > MAX_ZEICHEN)) return null
    nachrichten.push({ role, content: text })
  }
  if (nachrichten[nachrichten.length - 1].role !== "user") return null

  // Nur die letzten Nachrichten mitschicken; der Verlauf muss mit einer Nutzerfrage beginnen.
  let verlauf = nachrichten.slice(-MAX_NACHRICHTEN)
  while (verlauf.length && verlauf[0].role !== "user") verlauf = verlauf.slice(1)
  return verlauf.length ? verlauf : null
}

// Das Chatfenster fragt hier nach, ob der Assistent eingerichtet ist.
// Ohne API-Schlüssel bleibt er unsichtbar.
export async function GET() {
  return Response.json({ aktiv: Boolean(process.env.ANTHROPIC_API_KEY) })
}

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return Response.json({ fehler: "Der Assistent ist nicht eingerichtet." }, { status: 503 })
  }

  // Nur Aufrufe von der eigenen Website annehmen.
  const origin = req.headers.get("origin")
  const host = req.headers.get("host")
  if (origin && host && new URL(origin).host !== host) {
    return Response.json({ fehler: "Nicht erlaubt." }, { status: 403 })
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unbekannt"
  if (zuVieleAnfragen(ip)) {
    return Response.json({ fehler: UEBERLASTET }, { status: 429 })
  }

  let daten: unknown
  try {
    daten = await req.json()
  } catch {
    return Response.json({ fehler: "Ungültige Anfrage." }, { status: 400 })
  }
  const nachrichten = leseNachrichten(daten)
  if (!nachrichten) {
    return Response.json({ fehler: "Ungültige Anfrage." }, { status: 400 })
  }

  const client = new Anthropic()
  const stream = client.beta.messages.stream({
    model: MODELL,
    max_tokens: 4000,
    // Kurze Chat-Antworten: niedrige Stufe reicht und hält Kosten und Wartezeit klein.
    output_config: { effort: "low" },
    // Lehnt das Modell aus Sicherheitsgründen ab, übernimmt ein Ersatzmodell.
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    // Der lange, immer gleiche Wissenstext wird zwischengespeichert (rund 90 % günstiger).
    system: [{ type: "text", text: LOTSE_SYSTEM, cache_control: { type: "ephemeral" } }],
    messages: nachrichten,
  })

  const encoder = new TextEncoder()
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      // Nur den Antworttext weiterreichen, nicht die Überlegungen des Modells.
      stream.on("text", (teil) => controller.enqueue(encoder.encode(teil)))
      try {
        const antwort = await stream.finalMessage()
        if (antwort.stop_reason === "refusal") controller.enqueue(encoder.encode(ABLEHNUNG))
      } catch (fehler) {
        if (fehler instanceof Anthropic.RateLimitError) {
          controller.enqueue(encoder.encode(UEBERLASTET))
        } else if (fehler instanceof Anthropic.APIError) {
          console.error(`Lotse: Claude-API-Fehler ${fehler.status}`, fehler.message)
          controller.enqueue(encoder.encode(STOERUNG))
        } else {
          console.error("Lotse: unerwarteter Fehler", fehler)
          controller.enqueue(encoder.encode(STOERUNG))
        }
      } finally {
        controller.close()
      }
    },
    cancel() {
      stream.abort()
    },
  })

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Accel-Buffering": "no",
    },
  })
}

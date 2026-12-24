"use client"

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react"
import Link from "next/link"
import { Radar, Send, X } from "lucide-react"

type Nachricht = { role: "user" | "assistant"; content: string }

const BEGRUESSUNG =
  "Guten Tag, ich bin Lotse, der KI-Assistent von Luftraum247. Ich helfe Ihnen, die passende Drohnen-Leistung zu finden, und beantworte Fragen zu Preisen und Ablauf. Womit kann ich helfen?"

const VORSCHLAEGE = [
  "Was kostet eine PV-Thermografie?",
  "Mein Dach hat einen Sturmschaden. Was empfehlen Sie?",
  "Wie schnell bekomme ich einen Termin?",
]

const MAX_ZEICHEN = 1500

// Seitenpfade und E-Mail-Adresse im Antworttext anklickbar machen.
const LINK_MUSTER =
  /(\/(?:kontakt#kontaktformular|kontakt|preise|dienstleistungen|projekte|pv-thermografie|dachinspektion-drohne|drohnenvermessung|indoor-inspektion|ueber-uns|blog|datenschutz)(?![\w-])|info@luftraum247\.de)/g

function mitLinks(text: string): ReactNode[] {
  return text.split(LINK_MUSTER).map((teil, i) => {
    if (i % 2 === 0) return teil
    if (teil.includes("@")) {
      return (
        <a key={i} href={`mailto:${teil}`} className="text-cyan-300 underline underline-offset-2">
          {teil}
        </a>
      )
    }
    return (
      <Link key={i} href={teil} className="text-cyan-300 underline underline-offset-2">
        {teil}
      </Link>
    )
  })
}

export default function LotseChat() {
  const [aktiv, setAktiv] = useState(false)
  const [offen, setOffen] = useState(false)
  const [nachrichten, setNachrichten] = useState<Nachricht[]>([])
  const [eingabe, setEingabe] = useState("")
  const [laedt, setLaedt] = useState(false)
  const verlaufRef = useRef<HTMLDivElement>(null)
  const eingabeRef = useRef<HTMLTextAreaElement>(null)

  // Der Assistent erscheint nur, wenn auf dem Server ein API-Schlüssel hinterlegt ist.
  useEffect(() => {
    fetch("/api/lotse")
      .then((r) => (r.ok ? r.json() : { aktiv: false }))
      .then((d) => setAktiv(Boolean(d.aktiv)))
      .catch(() => setAktiv(false))
  }, [])

  useEffect(() => {
    if (offen) eingabeRef.current?.focus()
  }, [offen])

  useEffect(() => {
    const el = verlaufRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [nachrichten, laedt])

  useEffect(() => {
    if (!offen) return
    const beiTaste = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOffen(false)
    }
    window.addEventListener("keydown", beiTaste)
    return () => window.removeEventListener("keydown", beiTaste)
  }, [offen])

  async function senden(text: string) {
    const frage = text.trim().slice(0, MAX_ZEICHEN)
    if (!frage || laedt) return

    const verlauf: Nachricht[] = [...nachrichten, { role: "user", content: frage }]
    setNachrichten([...verlauf, { role: "assistant", content: "" }])
    setEingabe("")
    setLaedt(true)

    const setzeAntwort = (inhalt: string) =>
      setNachrichten([...verlauf, { role: "assistant", content: inhalt }])

    try {
      const res = await fetch("/api/lotse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: verlauf }),
      })

      if (!res.ok || !res.body) {
        const daten = await res.json().catch(() => null)
        setzeAntwort(
          daten?.fehler ??
            "Entschuldigung, das hat nicht geklappt. Sie erreichen uns über /kontakt#kontaktformular.",
        )
        return
      }

      const leser = res.body.getReader()
      const decoder = new TextDecoder()
      let antwort = ""
      for (;;) {
        const { done, value } = await leser.read()
        if (done) break
        antwort += decoder.decode(value, { stream: true })
        setzeAntwort(antwort)
      }
      if (!antwort.trim()) {
        setzeAntwort("Dazu habe ich gerade keine Antwort. Sie erreichen uns über /kontakt#kontaktformular.")
      }
    } catch {
      setzeAntwort(
        "Die Verbindung ist abgebrochen. Bitte versuchen Sie es erneut oder schreiben Sie uns über /kontakt#kontaktformular.",
      )
    } finally {
      setLaedt(false)
    }
  }

  function beimAbsenden(e: FormEvent) {
    e.preventDefault()
    void senden(eingabe)
  }

  if (!aktiv) return null

  return (
    <>
      {/* Knopf unten links: rechts sitzt die Kontaktleiste, mobil liegt sie in der Mitte. */}
      {!offen && (
        <button
          type="button"
          onClick={() => setOffen(true)}
          aria-label="Lotse, den KI-Assistenten von Luftraum247, öffnen"
          className="fixed bottom-4 left-4 z-50 flex h-12 items-center gap-2 rounded-full bg-blue-600 px-3 text-white shadow-lg shadow-blue-900/40 transition hover:bg-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 lg:bottom-6 lg:left-6 lg:px-4"
        >
          <Radar className="h-6 w-6" aria-hidden="true" />
          <span className="hidden text-sm font-medium sm:inline">Fragen? Lotse hilft</span>
        </button>
      )}

      {offen && (
        <div
          role="dialog"
          aria-label="Lotse, KI-Assistent von Luftraum247"
          className="fixed inset-x-2 bottom-2 z-[55] flex max-h-[min(640px,calc(100dvh-6rem))] flex-col overflow-hidden rounded-xl border border-zinc-700 bg-zinc-950 text-white shadow-2xl sm:inset-x-auto sm:bottom-6 sm:left-6 sm:w-[380px]"
        >
          <div className="flex items-center gap-3 border-b border-zinc-800 bg-zinc-900 px-4 py-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600">
              <Radar className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-semibold leading-tight">Lotse</p>
              <p className="text-xs text-zinc-400">KI-Assistent von Luftraum247</p>
            </div>
            <button
              type="button"
              onClick={() => setOffen(false)}
              aria-label="Chat schließen"
              className="rounded p-1 text-zinc-400 hover:bg-zinc-800 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div ref={verlaufRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-sm" aria-live="polite">
            <p className="max-w-[88%] whitespace-pre-wrap rounded-lg rounded-tl-none bg-zinc-800 px-3 py-2 leading-relaxed">
              {BEGRUESSUNG}
            </p>

            {nachrichten.length === 0 && (
              <div className="flex flex-col items-start gap-2 pt-1">
                {VORSCHLAEGE.map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => void senden(v)}
                    className="rounded-full border border-blue-500/50 px-3 py-1.5 text-left text-xs text-blue-200 hover:bg-blue-900/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                  >
                    {v}
                  </button>
                ))}
              </div>
            )}

            {nachrichten.map((n, i) =>
              n.role === "user" ? (
                <p
                  key={i}
                  className="ml-auto max-w-[88%] whitespace-pre-wrap rounded-lg rounded-tr-none bg-blue-600 px-3 py-2 leading-relaxed"
                >
                  {n.content}
                </p>
              ) : (
                <p
                  key={i}
                  className="max-w-[88%] whitespace-pre-wrap rounded-lg rounded-tl-none bg-zinc-800 px-3 py-2 leading-relaxed"
                >
                  {n.content ? mitLinks(n.content) : <span className="text-zinc-400">Lotse schreibt …</span>}
                </p>
              ),
            )}
          </div>

          <form onSubmit={beimAbsenden} className="border-t border-zinc-800 bg-zinc-900 p-3">
            <div className="flex items-end gap-2">
              <textarea
                ref={eingabeRef}
                value={eingabe}
                onChange={(e) => setEingabe(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault()
                    void senden(eingabe)
                  }
                }}
                rows={2}
                maxLength={MAX_ZEICHEN}
                placeholder="Ihre Frage …"
                aria-label="Ihre Frage an Lotse"
                className="min-h-[44px] flex-1 resize-none rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none"
              />
              <button
                type="submit"
                disabled={laedt || !eingabe.trim()}
                aria-label="Frage senden"
                className="flex h-11 w-11 items-center justify-center rounded-md bg-blue-600 text-white hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                <Send className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-2 text-[11px] leading-snug text-zinc-500">
              Lotse ist eine KI und kann sich irren; verbindlich ist Ihr Angebot. Ihre Eingaben werden zur Beantwortung
              an Anthropic (USA) übermittelt. Bitte keine vertraulichen Daten eingeben.{" "}
              <Link href="/datenschutz" className="underline hover:text-zinc-300">
                Datenschutz
              </Link>
            </p>
          </form>
        </div>
      )}
    </>
  )
}

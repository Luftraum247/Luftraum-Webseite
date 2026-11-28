"use client"

import Script from "next/script"
import Link from "next/link"
import { useEffect, useState } from "react"
import type {} from "@opinly/shared/pixel"

// Öffentlicher, nur-schreibender Schlüssel des Opinly-Pixels (darf im Browser stehen).
const PIXEL_KEY = "pk-UD2ays4IZVmOlZiK37YiEdRMQ04rE-1tV1cdRMg"
const STORAGE_KEY = "luftraum247-analytics-consent"
export const OPEN_CONSENT_EVENT = "luftraum247:open-consent"

type Consent = "granted" | "denied" | null

const readConsent = (): Consent => {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    return v === "granted" || v === "denied" ? v : null
  } catch {
    return null
  }
}

/**
 * Lädt das Opinly-Analyse-Pixel erst nach Einwilligung (§ 25 TDDDG / DSGVO).
 * Ohne Zustimmung wird nichts geladen und nichts gespeichert.
 */
export default function OpinlyAnalytics() {
  const [consent, setConsent] = useState<Consent>(null)
  const [showBanner, setShowBanner] = useState(false)

  useEffect(() => {
    const c = readConsent()
    setConsent(c)
    setShowBanner(c === null)
    const open = () => setShowBanner(true)
    window.addEventListener(OPEN_CONSENT_EVENT, open)

    // Direkte Kontaktaufnahme (E-Mail, Telefon, WhatsApp) als Kontakt-Ereignis zählen.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null
      if (!a) return
      const href = a.getAttribute("href") || ""
      const method = href.startsWith("mailto:")
        ? "email"
        : href.startsWith("tel:")
          ? "telefon"
          : /(^|\/\/)(wa\.me|api\.whatsapp\.com)/.test(href)
            ? "whatsapp"
            : null
      if (method) trackEvent("contact", { method })
    }
    document.addEventListener("click", onClick, { capture: true })

    return () => {
      window.removeEventListener(OPEN_CONSENT_EVENT, open)
      document.removeEventListener("click", onClick, { capture: true })
    }
  }, [])

  const decide = (value: "granted" | "denied") => {
    try {
      localStorage.setItem(STORAGE_KEY, value)
    } catch {
      /* Speicher nicht verfügbar: Entscheidung gilt nur für diesen Besuch */
    }
    // Widerruf: Seite neu laden, damit ein bereits geladenes Pixel nicht weiterläuft.
    if (consent === "granted" && value === "denied") {
      window.location.reload()
      return
    }
    setConsent(value)
    setShowBanner(false)
  }

  return (
    <>
      {consent === "granted" && (
        <Script id="opinly-pixel" strategy="afterInteractive" src="https://static.opinly.ai/p.js" data-key={PIXEL_KEY} />
      )}
      {showBanner && (
        <div
          role="dialog"
          aria-live="polite"
          aria-label="Einwilligung zur Analyse"
          className="fixed inset-x-0 bottom-0 z-[60] border-t border-zinc-700 bg-zinc-900/95 p-4 text-sm text-zinc-200 backdrop-blur md:inset-x-auto md:bottom-6 md:left-6 md:max-w-md md:rounded-lg md:border"
        >
          <p className="mb-3">
            Wir möchten anonym messen, wie unsere Website genutzt wird (Seitenaufrufe, Klicks, Anfragen), um sie zu
            verbessern. Dafür nutzen wir Opinly. Das geschieht nur mit Ihrer Zustimmung und lässt sich jederzeit
            widerrufen.{" "}
            <Link href="/datenschutz" className="text-blue-400 underline">
              Mehr erfahren
            </Link>
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => decide("denied")}
              className="min-h-11 flex-1 rounded-md border border-zinc-600 px-4 font-medium hover:bg-zinc-800"
            >
              Ablehnen
            </button>
            <button
              type="button"
              onClick={() => decide("granted")}
              className="min-h-11 flex-1 rounded-md border border-zinc-600 px-4 font-medium hover:bg-zinc-800"
            >
              Zustimmen
            </button>
          </div>
        </div>
      )}
    </>
  )
}

/** Sendet ein Ereignis an Opinly, falls das Pixel (nach Einwilligung) geladen ist. Keine personenbezogenen Daten übergeben. */
export function trackEvent(name: string, props?: Record<string, unknown>) {
  try {
    window.opinly?.track(name, props)
  } catch {
    /* Analyse darf die Seite nie stören */
  }
}

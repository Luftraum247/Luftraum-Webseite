"use client"

import { OPEN_CONSENT_EVENT } from "@/components/opinly-analytics"

// Öffnet das Einwilligungs-Banner erneut, damit Besucher ihre Wahl ändern oder widerrufen können.
export default function ConsentSettingsLink({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}>
      Cookie-Einstellungen
    </button>
  )
}

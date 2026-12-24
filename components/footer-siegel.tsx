"use client"

import { usePathname } from "next/navigation"
import { Star } from "lucide-react"
import ProvenExpertSeal from "./proven-expert-seal"

// Das ProvenExpert-Skript kann nur ein Siegel pro Seite anzeigen. Auf der
// Startseite steht es im Startbild, im Footer bleibt dort nur der Link.
export default function FooterSiegel() {
  if (usePathname() !== "/") return <ProvenExpertSeal widgetContainerId="proSealWidget-footer" />

  return (
    <a
      href="https://www.provenexpert.com/luftraum247-de/"
      target="_blank"
      rel="noopener noreferrer nofollow"
      className="flex items-center text-gray-400 transition-colors hover:text-blue-400"
    >
      <Star className="mr-3 h-5 w-5 flex-shrink-0 text-blue-400" />
      Bewertungen auf ProvenExpert
    </a>
  )
}

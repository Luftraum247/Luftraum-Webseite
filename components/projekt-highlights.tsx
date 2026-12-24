import Image from "next/image"
import Link from "next/link"
import { ChevronRight, SunMedium } from "lucide-react"

// Kennzahlen aus den Projektberichten auf /projekte. Bei Änderungen dort bitte
// auch hier anpassen.
const HIGHLIGHTS = [
  {
    kunde: "VW Nutzfahrzeuge, Hannover",
    zahl: "30.000 m²",
    aussage: "Hallendach geprüft",
    text: "Bauwerksprüfung nach VDI 6200 per Indoor-Drohne, zusammen mit dem Ingenieurbüro IC-L.",
    bild: "/vw-nutzfahrzeuge-inspektion.jpg",
    alt: "Halle bei VW Nutzfahrzeuge während der Drohneninspektion",
  },
  {
    kunde: "Bahlsen",
    zahl: "100 → 15",
    aussage: "Hotspot-Faktor gesenkt",
    text: "Thermografie und Reinigung der Solaranlage. Das entspricht einer Verbesserung um 85 %.",
    bild: "/ProjektBahlsen2.JPEG",
    alt: "Solaranlage auf dem Dach von Bahlsen",
  },
  {
    kunde: "Toyota",
    zahl: "3 in 1",
    aussage: "Alles aus einer Hand",
    text: "Drohnen-Thermografie, Reinigung und VDE-konforme Prüfung der PV-Anlage, inklusive Dokumentation.",
    // Eigenes Foto fehlt noch: Das Bild auf /projekte stammt aus Google Maps.
    bild: null,
    alt: "",
  },
]

export default function ProjektHighlights() {
  return (
    <section id="ergebnisse" className="bg-zinc-900 pt-20">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-5xl">Ergebnisse, die zählen</h2>
          <p className="mx-auto max-w-3xl text-xl text-gray-400">Drei Projekte aus unserer Praxis</p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {HIGHLIGHTS.map((h) => (
            <Link
              key={h.kunde}
              href="/projekte"
              className="group relative flex min-h-[24rem] flex-col justify-end overflow-hidden rounded-lg border border-zinc-700 transition-colors hover:border-blue-500"
            >
              {h.bild ? (
                <Image
                  src={h.bild}
                  alt={h.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-blue-700 to-[#071a33]">
                  <SunMedium
                    aria-hidden="true"
                    strokeWidth={1}
                    className="absolute -right-6 -top-6 h-48 w-48 text-cyan-300/40 transition-transform duration-500 group-hover:rotate-45"
                  />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black from-30% via-black/80 via-65% to-transparent" />
              <div className="relative p-6">
                <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-cyan-400">{h.kunde}</h3>
                <p className="text-4xl font-bold lg:text-5xl">{h.zahl}</p>
                <p className="mb-3 mt-1 text-lg font-semibold">{h.aussage}</p>
                <p className="mb-4 text-gray-300">{h.text}</p>
                <span className="inline-flex items-center text-blue-400 group-hover:text-blue-300">
                  Zum Projekt <ChevronRight className="ml-1 h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

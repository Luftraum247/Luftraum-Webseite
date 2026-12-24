"use client"

import Schneefall from "./schneefall"
import { useWeihnachtszeit } from "./use-weihnachtszeit"

// Grußkarte 2026/2027 auf der Startseite. Die animierte Karte liegt als
// eigenständige Datei unter /weihnachtsgruss-2026.html.
export default function Weihnachtsgruss() {
  const aktiv = useWeihnachtszeit()
  if (!aktiv) return null

  return (
    <section id="weihnachtsgruss" className="relative bg-gradient-to-b from-black via-[#071a33] to-zinc-900 py-16 md:py-20">
      <Schneefall />
      <div className="container relative z-10 mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Danke für ein starkes Jahr 2026
          </p>
          <h2 className="mb-4 text-3xl font-bold md:text-5xl">Frohe Weihnachten und ein gutes neues Jahr 2027</h2>
          <p className="text-lg text-gray-300 md:text-xl">
            Wir danken unseren Kundinnen, Kunden und Geschäftspartnern für das Vertrauen und die gute Zusammenarbeit.
            Wir wünschen Ihnen erholsame Feiertage und freuen uns auf die gemeinsamen Projekte im neuen Jahr.
          </p>
          <p className="mt-4 text-gray-400">Jorge Marques, Luftraum247</p>
        </div>

        <div className="mx-auto mt-10 max-w-5xl overflow-hidden rounded-xl border border-white/10 shadow-2xl shadow-cyan-900/30">
          <iframe
            src="/weihnachtsgruss-2026.html"
            title="Animierte Grußkarte von Luftraum247 zu Weihnachten 2026 und Neujahr 2027"
            loading="lazy"
            className="block aspect-[16/10] w-full border-0 bg-[#030b17]"
          />
        </div>

        <p className="mt-4 text-center text-sm text-gray-400">
          <a
            href="/weihnachtsgruss-2026.html"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 hover:text-cyan-300"
          >
            Grußkarte groß ansehen
          </a>
        </p>
      </div>
    </section>
  )
}

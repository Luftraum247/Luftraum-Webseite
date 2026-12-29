"use client"

import { useWeihnachtszeit } from "./use-weihnachtszeit"

// Interaktiver Neujahrsgruß 2027 auf der Startseite. Die Drohnenshow liegt als
// eigenständige Datei unter /neujahrsgruss-2027.html und enthält Text und Bedienung.
export default function Neujahrsgruss() {
  const aktiv = useWeihnachtszeit()
  if (!aktiv) return null

  return (
    <section id="neujahrsgruss" aria-label="Neujahrsgruß 2027" className="bg-black py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-xl border border-white/10">
          <iframe
            src="/neujahrsgruss-2027.html"
            title="Interaktive Drohnen-Lichtshow von Luftraum247 zum neuen Jahr 2027"
            loading="lazy"
            className="block h-[820px] w-full border-0 bg-[#061723] md:h-[720px]"
          />
        </div>
        <p className="mt-4 text-center text-sm text-gray-400">
          <a
            href="/neujahrsgruss-2027.html"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 hover:text-cyan-300"
          >
            Drohnenshow groß ansehen
          </a>
        </p>
      </div>
    </section>
  )
}

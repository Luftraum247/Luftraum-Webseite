import type { Metadata } from "next"
import Link from "next/link"
import { CheckCircle2, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import BreadcrumbSchema from "@/components/breadcrumb-schema"
import { gruppen } from "@/lib/preise"

export const metadata: Metadata = {
  title: "Preise für Drohneninspektion, Thermografie & Vermessung | Luftraum247",
  description:
    "Was kostet eine Drohneninspektion? Alle Pakete mit Ab-Preisen: PV-Thermografie ab 199 €, Dachinspektion ab 299 €, Vermessung ab 399 € (netto). Anfahrt bis 30 km ab Hannover kostenfrei.",
  alternates: { canonical: "/preise" },
}

const brutto = (netto: number) =>
  (netto * 1.19).toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €"
const faktoren = [
  "Größe der Fläche, des Gebäudes oder der Anlage (m² bzw. kWp)",
  "Zugänglichkeit und Flugbedingungen vor Ort",
  "Gewünschter Bericht: Fotodokumentation, Normprotokoll oder 3D-Modell",
  "Einmaliger Auftrag oder regelmäßige Inspektion: 10 % Kombi-Rabatt auf Thermografie + Reinigung oder bei Wartungsvertrag",
  "Anfahrt: bis 30 km ab Hannover kostenfrei",
]

export default function PreisePage() {
  return (
    <main className="min-h-screen bg-black pb-20 pt-28 text-white md:pt-36">
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://www.luftraum247.de/" },
          { name: "Preise", url: "https://www.luftraum247.de/preise" },
        ]}
      />
      <div className="container mx-auto px-4">
        <nav className="mb-6 text-sm text-zinc-400" aria-label="Brotkrumen">
          <Link href="/" className="hover:text-blue-400">Home</Link> / <span className="text-zinc-300">Preise</span>
        </nav>
        <div className="mb-12 max-w-3xl">
          <h1 className="mb-6 text-4xl font-bold leading-tight md:text-6xl">Was kostet eine Drohneninspektion?</h1>
          <p className="text-lg text-zinc-300 md:text-xl">
            Hier finden Sie alle Pakete mit Ab-Preisen (netto zzgl. 19 % MwSt.). So wissen Sie vorab, womit Sie rechnen können. Ihr genaues Angebot
            erhalten Sie nach einer kurzen Anfrage innerhalb von 24–48 Stunden, die Erstberatung ist kostenlos.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {gruppen.map((g) => (
            <section key={g.titel} className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
              <div className="mb-4 flex items-center justify-between gap-4">
                <h2 className="text-2xl font-bold">{g.titel}</h2>
                {g.link && g.link !== "/dienstleistungen" && (
                  <Link href={g.link} className="flex flex-none items-center text-sm font-medium text-blue-400 hover:underline">
                    Details <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
              <ul className="divide-y divide-zinc-800">
                {g.zeilen.map((z) => (
                  <li key={z.name} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <div>
                      <p className="font-semibold">{z.name}</p>
                      <p className="text-sm text-zinc-400">{z.info}</p>
                    </div>
                    <div className="flex-none sm:text-right">
                      <p className="whitespace-nowrap font-bold text-blue-300">{z.preis}</p>
                      {(() => {
                        const m = z.preis.match(/ab (\d+) €/)
                        return m ? <p className="whitespace-nowrap text-xs text-zinc-500">{brutto(Number(m[1]))} inkl. MwSt.</p> : null
                      })()}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <section className="mt-12 grid gap-8 rounded-xl border border-blue-900/50 bg-blue-950/30 p-8 md:grid-cols-2">
          <div>
            <h2 className="mb-4 text-2xl font-bold">Wovon der Preis abhängt</h2>
            <ul className="space-y-3">
              {faktoren.map((f) => (
                <li key={f} className="flex gap-3 text-zinc-200">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-blue-400" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col justify-center">
            <h2 className="mb-3 text-2xl font-bold">Ihr genauer Preis in 24–48 Stunden</h2>
            <p className="mb-6 text-zinc-300">
              Beschreiben Sie kurz Objekt und Ziel, wir melden uns mit einem verbindlichen Angebot. Für regelmäßige
              Inspektionen erstellen wir gern ein individuelles Paket.
            </p>
            <Button className="w-fit bg-blue-600 px-6 py-6 text-base text-white hover:bg-blue-700" asChild>
              <Link href="/kontakt#kontaktformular">Kostenloses Angebot anfordern</Link>
            </Button>
          </div>
        </section>

        <p className="mt-8 text-sm text-zinc-500">
          Alle Preise sind Ab-Preise in Euro, netto zuzüglich 19 % MwSt. Darunter steht jeweils der Bruttopreis inklusive
          MwSt. Der endgültige Preis richtet sich nach Umfang und Objekt und steht in Ihrem Angebot.
        </p>
      </div>
    </main>
  )
}

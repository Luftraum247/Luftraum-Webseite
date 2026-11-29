import type { Metadata } from "next"
import Link from "next/link"
import { CheckCircle2, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import BreadcrumbSchema from "@/components/breadcrumb-schema"

export const metadata: Metadata = {
  title: "Preise für Drohneninspektion, Thermografie & Vermessung | Luftraum247",
  description:
    "Was kostet eine Drohneninspektion? Alle Pakete mit Ab-Preisen: PV-Thermografie ab 199 €, Dachinspektion ab 299 €, Vermessung ab 399 € (netto). Anfahrt bis 30 km ab Hannover kostenfrei.",
  alternates: { canonical: "/preise" },
}

type Zeile = { name: string; preis: string; info: string }

const brutto = (netto: number) =>
  (netto * 1.19).toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €"
type Gruppe = { titel: string; link?: string; zeilen: Zeile[] }

// Preise aus den Paketen auf /dienstleistungen
const gruppen: Gruppe[] = [
  {
    titel: "PV-Anlagen und Thermografie",
    link: "/pv-thermografie",
    zeilen: [
      { name: "PV-Thermografie Basis (0–20 kWp)", preis: "ab 199 € privat / 299 € gewerbl.", info: "Nach DIN VDE V 0126-23-3, PDF-Protokoll, Handlungsempfehlungen" },
      { name: "PV-Thermografie Gewerbe (21–100 kWp)", preis: "ab 549 €", info: "Nach DIN VDE V 0126-23-3, Modulzuordnung, PDF-Protokoll" },
      { name: "Solar Care Plus", preis: "auf Anfrage", info: "Thermografie, Reinigung und Prüfung aus einer Hand, 10 % Kombi-Rabatt" },
      { name: "Gebäude-Thermografie (bis 5.000 m²)", preis: "ab 389 €", info: "Wärmeverluste finden, Sanierung planen" },
    ],
  },
  {
    titel: "Dach-, Gebäude- und Bauwerksprüfung",
    link: "/dachinspektion-drohne",
    zeilen: [
      { name: "Immobilien-Inspektion", preis: "ab 299 €", info: "Dach und Fassade ohne Gerüst, Schadens- und Versicherungsdokumentation" },
      { name: "Bauwerksprüfung nach VDI 6200", preis: "ab 449 €", info: "Standsicherheit, Verkehrssicherheit, normgerechte Dokumentation" },
      { name: "InfraCheck Complete", preis: "ab 799 €", info: "Brücken, Tunnel, Parkhäuser, DIN 1076-konforme Dokumentation" },
    ],
  },
  {
    titel: "Vermessung und 3D",
    link: "/drohnenvermessung",
    zeilen: [
      { name: "2D-Paket (Orthomosaik)", preis: "ab 399 €", info: "RTK ±2 cm, Passpunkte inklusive, Cloud-Zugang" },
      { name: "3D-Paket (3D-Modell)", preis: "ab 449 €", info: "RTK ±2 cm, Passpunkte inklusive, Cloud-Zugang" },
      { name: "3D Digitales Aufmaß", preis: "auf Anfrage", info: "Flächen, Volumen, Füllmengen, Geländemodell" },
    ],
  },
  {
    titel: "Indoor und Rauchmelder",
    link: "/indoor-inspektion",
    zeilen: [
      { name: "Indoor-Inspektion Basic", preis: "ab 399 €", info: "Hallen, Lager, schwer zugängliche Bereiche" },
      { name: "Rauchmelderprüfung nach DIN 14676", preis: "ab 299 €", info: "Drohnen-Ersterfassung, digitales Melderkataster, manuelle Prüfung" },
    ],
  },
  {
    titel: "Industrie und Energie",
    link: "/dienstleistungen",
    zeilen: [
      { name: "IndustryCheck Medium", preis: "ab 599 €", info: "Regelmäßige Inspektion von Anlagen bis 15.000 m²" },
      { name: "PowerGrid Check", preis: "ab 99 € pro Mast", info: "Hochspannungsmasten, Isolatoren, Korrosion" },
      { name: "WindCheck Premium", preis: "ab 599 € pro Anlage", info: "Rotorblatt-Inspektion von Windenergieanlagen" },
    ],
  },
  {
    titel: "Luftbild und Video",
    link: "/dienstleistungen",
    zeilen: [
      { name: "Luftbildfotografie Basic", preis: "ab 199 €", info: "4K/8K-Fotos, Bearbeitung, kommerzielle Nutzungsrechte" },
      { name: "Luftbild-Video Premium", preis: "ab 499 €", info: "Schnitt, Farbkorrektur, Musik, Social-Media-Formate" },
      { name: "Event-Dokumentation", preis: "ab 799 €", info: "Mehrere Perspektiven, Zeitraffer, Highlight-Video" },
    ],
  },
]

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

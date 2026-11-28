import Image from "next/image"
import Link from "next/link"
import { CheckCircle2, ShieldCheck, Clock, MapPin, BadgeCheck, ChevronRight, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import BreadcrumbSchema from "@/components/breadcrumb-schema"
import { getLeistung, type Leistung } from "@/lib/leistungen"

const SITE = "https://www.luftraum247.de"

const vertrauen = [
  { icon: Clock, titel: "Angebot in 24–48 h", text: "Schnelle, verbindliche Rückmeldung" },
  { icon: MapPin, titel: "Anfahrt bis 30 km frei", text: "Aus Hannover, deutschlandweit im Einsatz" },
  { icon: ShieldCheck, titel: "Bis 5 Mio. € versichert", text: "Gewerbliche Haftpflicht" },
  { icon: BadgeCheck, titel: "LBA-registriert", text: "Alle Genehmigungen inklusive" },
]

const ablauf = [
  { titel: "Anfrage", text: "Formular, Telefon oder WhatsApp. Die Erstberatung ist kostenlos." },
  { titel: "Angebot", text: "Innerhalb von 24–48 Stunden mit klarem Leistungsumfang und Preis." },
  { titel: "Befliegung", text: "Termin passend zum Wetter, Genehmigungen übernehmen wir." },
  { titel: "Ergebnis", text: "Bericht, Bilder und Daten digital, mit Handlungsempfehlungen." },
]

/** Kleinster Ab-Preis eines Pakets, z. B. "Ab 199 €" -> 199 */
const abPreis = (l: Leistung) => {
  const zahlen = l.pakete
    .map((p) => p.preis.match(/(\d[\d.]*)\s*€/))
    .filter(Boolean)
    .map((m) => Number(m![1].replace(".", "")))
  return zahlen.length ? Math.min(...zahlen) : null
}

export default function LeistungPage({ leistung: l }: { leistung: Leistung }) {
  const url = `${SITE}/${l.slug}`
  const minPreis = abPreis(l)
  const verwandt = l.verwandt.map(getLeistung).filter(Boolean) as Leistung[]

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: l.h1,
    description: l.metaDescription,
    url,
    areaServed: [
      { "@type": "City", name: "Hannover" },
      { "@type": "Country", name: "Deutschland" },
    ],
    provider: { "@id": `${SITE}/#organization` },
    ...(minPreis
      ? {
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "EUR",
            lowPrice: minPreis,
            url,
          },
        }
      : {}),
  }
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: l.faq.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <BreadcrumbSchema
        items={[
          { name: "Home", url: `${SITE}/` },
          { name: "Dienstleistungen", url: `${SITE}/dienstleistungen` },
          { name: l.navName, url },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* Hero */}
      <section className="relative overflow-hidden pt-28 pb-14 md:pt-36 md:pb-20">
        <div className="absolute inset-0">
          <Image src={l.bild} alt={l.bildAlt} fill priority sizes="100vw" className="object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/40" />
        </div>
        <div className="container relative mx-auto px-4">
          <nav className="mb-6 text-sm text-zinc-400" aria-label="Brotkrumen">
            <Link href="/" className="hover:text-blue-400">Home</Link> /{" "}
            <Link href="/dienstleistungen" className="hover:text-blue-400">Dienstleistungen</Link> /{" "}
            <span className="text-zinc-300">{l.navName}</span>
          </nav>
          <div className="max-w-3xl">
            <h1 className="mb-6 text-4xl font-bold leading-tight md:text-6xl">{l.h1}</h1>
            <p className="mb-8 text-lg text-zinc-200 md:text-xl">{l.intro}</p>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button className="bg-blue-600 px-6 py-6 text-base text-white hover:bg-blue-700" asChild>
                <Link href="/kontakt#kontaktformular">
                  Kostenloses Angebot anfordern <ChevronRight className="ml-1 h-5 w-5" />
                </Link>
              </Button>
              {minPreis && (
                <p className="text-zinc-300">
                  Pakete ab <span className="text-2xl font-bold text-white">{minPreis} €</span>
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Vertrauensleiste */}
      <section className="border-y border-zinc-800 bg-zinc-950">
        <div className="container mx-auto grid grid-cols-2 gap-6 px-4 py-8 md:grid-cols-4">
          {vertrauen.map((v) => (
            <div key={v.titel} className="flex items-start gap-3">
              <v.icon className="mt-0.5 h-6 w-6 flex-none text-blue-400" aria-hidden="true" />
              <div>
                <p className="font-semibold text-white">{v.titel}</p>
                <p className="text-sm text-zinc-400">{v.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Vorteile */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-6 md:grid-cols-3">
            {l.vorteile.map((v) => (
              <div key={v.titel} className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
                <h2 className="mb-2 text-xl font-bold">{v.titel}</h2>
                <p className="text-zinc-300">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Einsatzfälle */}
      <section className="bg-zinc-950 py-16">
        <div className="container mx-auto grid items-center gap-10 px-4 md:grid-cols-2">
          <div>
            <h2 className="mb-4 text-3xl font-bold">{l.einsatz.titel}</h2>
            <p className="mb-6 text-lg text-zinc-300">{l.einsatz.text}</p>
            <ul className="space-y-3">
              {l.einsatzListe.map((e) => (
                <li key={e} className="flex gap-3 text-zinc-200">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-blue-400" aria-hidden="true" />
                  {e}
                </li>
              ))}
            </ul>
          </div>
          {l.referenz && (
            <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
              <div className="relative aspect-video">
                <Image src={l.referenz.bild} alt={l.referenz.bildAlt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="p-6">
                <h3 className="mb-2 text-xl font-bold">{l.referenz.titel}</h3>
                <p className="mb-4 text-zinc-300">{l.referenz.text}</p>
                <Link href="/projekte" className="font-medium text-blue-400 hover:underline">
                  Alle Projekte ansehen
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Pakete und Preise */}
      <section className="py-16" id="preise">
        <div className="container mx-auto px-4">
          <h2 className="mb-3 text-3xl font-bold">Pakete und Preise</h2>
          <p className="mb-10 max-w-2xl text-zinc-400">
            Transparente Ab-Preise. Den genauen Preis für Ihr Objekt erhalten Sie nach einer kurzen Anfrage, innerhalb von
            24–48 Stunden.
          </p>
          <div className={`grid gap-6 ${l.pakete.length === 3 ? "lg:grid-cols-3" : "md:grid-cols-2"}`}>
            {l.pakete.map((p, i) => (
              <div
                key={p.name}
                className={`flex flex-col rounded-xl border p-6 ${
                  i === 0 ? "border-blue-500 bg-blue-950/30" : "border-zinc-800 bg-zinc-900"
                }`}
              >
                {i === 0 && (
                  <span className="mb-3 w-fit rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold">Am häufigsten gewählt</span>
                )}
                <h3 className="text-xl font-bold">{p.name}</h3>
                <p className="mt-2 text-2xl font-bold text-blue-300">{p.preis}</p>
                <p className="mt-3 text-zinc-300">{p.text}</p>
                <ul className="mt-5 flex-1 space-y-2">
                  {p.punkte.map((pt) => (
                    <li key={pt} className="flex gap-2 text-sm text-zinc-200">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-blue-400" aria-hidden="true" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <Button className="mt-6 w-full bg-blue-600 text-white hover:bg-blue-700" asChild>
                  <Link href="/kontakt#kontaktformular">Angebot anfragen</Link>
                </Button>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-zinc-500">
            Anfahrt bis 30 km ab Hannover kostenfrei. Alle Preise im Überblick:{" "}
            <Link href="/preise" className="text-blue-400 hover:underline">Preisübersicht</Link>
          </p>
        </div>
      </section>

      {/* Ablauf */}
      <section className="bg-zinc-950 py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-10 text-3xl font-bold">So einfach läuft es ab</h2>
          <ol className="grid gap-6 md:grid-cols-4">
            {ablauf.map((s, i) => (
              <li key={s.titel} className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
                <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-bold">{i + 1}</span>
                <h3 className="mb-1 text-lg font-bold">{s.titel}</h3>
                <p className="text-zinc-300">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="container mx-auto max-w-3xl px-4">
          <h2 className="mb-8 text-3xl font-bold">Häufige Fragen</h2>
          <div className="space-y-3">
            {l.faq.map((f) => (
              <details key={f.question} className="group rounded-xl border border-zinc-800 bg-zinc-900 p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                  {f.question}
                  <ChevronRight className="h-5 w-5 flex-none transition-transform group-open:rotate-90" aria-hidden="true" />
                </summary>
                <p className="mt-3 text-zinc-300">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Verwandte Leistungen */}
      {verwandt.length > 0 && (
        <section className="bg-zinc-950 py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-6 text-2xl font-bold">Das könnte Sie auch interessieren</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {verwandt.map((v) => (
                <Link
                  key={v.slug}
                  href={`/${v.slug}`}
                  className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900 p-5 hover:border-blue-500"
                >
                  <span className="font-semibold">{v.h1}</span>
                  <ChevronRight className="h-5 w-5 text-blue-400" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Abschluss-CTA */}
      <section className="border-t border-blue-900/40 bg-blue-950/40 py-16">
        <div className="container mx-auto flex flex-col items-start gap-6 px-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="mb-2 text-3xl font-bold">Lassen Sie uns über Ihr Objekt sprechen</h2>
            <p className="text-lg text-zinc-300">Kostenlose Erstberatung, Angebot innerhalb von 24–48 Stunden.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button className="bg-blue-600 px-6 py-6 text-base text-white hover:bg-blue-700" asChild>
              <Link href="/kontakt#kontaktformular">Angebot anfordern</Link>
            </Button>
            <Button variant="outline" className="border-blue-600 px-6 py-6 text-base text-blue-300 hover:bg-blue-950" asChild>
              <a href="https://wa.me/491631902432">
                <Phone className="mr-2 h-5 w-5" aria-hidden="true" /> WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}

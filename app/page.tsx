import Image from "next/image"
import Link from "next/link"
import Script from "next/script"
import { ChevronRight, MapPin, Phone, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import ReferencesCarousel from "@/components/references-carousel"
import TestimonialsCarousel from "@/components/testimonials-carousel"
import FAQSchema from "@/components/faq-schema"
import ProjektHighlights from "@/components/projekt-highlights"
import ProvenExpertSeal from "@/components/proven-expert-seal"
import { faqItems } from "@/lib/faq-items"
import Schneefall from "@/components/weihnachten/schneefall"
import Schneehaube from "@/components/weihnachten/schneehaube"
import Weihnachtsgruss from "@/components/weihnachten/weihnachtsgruss"
import type { Metadata } from "next"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  title: "Drohnen-Dienstleister Hannover: Inspektion & Vermessung | Luftraum247",
  description:
    "Drohneninspektion, PV-Thermografie und 3D-Vermessung aus Hannover, deutschlandweit. Ohne Gerüst, Ergebnisse in 24–48 Stunden, LBA-registriert und bis 5 Mio. € versichert.",
  openGraph: {
    title: "Drohnen-Dienstleister Hannover: Inspektion & Vermessung | Luftraum247",
    description:
      "Drohneninspektion, PV-Thermografie und 3D-Vermessung aus Hannover, deutschlandweit. Ohne Gerüst, Ergebnisse in 24–48 Stunden.",
  },
}

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div id="soro-blog"></div>
      <Script
        src="https://app.trysoro.com/api/embed/c878b43c-ad52-4799-bc18-44136e52f0e0"
        strategy="lazyOnload"
      />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-start lg:items-center overflow-hidden pt-28 pb-16 md:pt-32 md:pb-20 lg:pt-0 lg:pb-0">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-05-14%20at%2015.43.33-3KtdDhV59Gizi59JyoUP1O3huMVcfq.png"
            alt="Collage von Drohneninspektionen: Thermografie von Solaranlagen, Inspektion von Stromleitungen, Industrieanlagen und Windkraftanlagen"
            fill
            sizes="100vw"
            className="object-cover opacity-80"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black"></div>
          <Schneefall />
        </div>

        <div className="container mx-auto px-4 z-10 relative py-0">
          <div className="flex flex-col lg:grid lg:grid-cols-[1fr,auto] gap-8 lg:items-center">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-6xl font-bold mb-4">
                Drohnengestützte PV-Thermografie & Bauinspektionen in Hannover
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-gray-300">
                DIN/IEC-konform mit 24/48h Reaktionszeit.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8 lg:mb-0">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg" asChild>
                  <Link href="/dienstleistungen">
                    Unsere Dienstleistungen
                    <Schneehaube versatz={0} />
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  className="border-blue-600 text-blue-400 hover:bg-blue-900/20 px-8 py-6 text-lg bg-transparent"
                  asChild
                >
                  <Link href="/kontakt#kontaktformular">
                    Angebot in 24h anfordern
                    <Schneehaube versatz={1} />
                  </Link>
                </Button>
              </div>
            </div>

            {/* ProvenExpert Seal - bottom on mobile, right side on desktop */}
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 lg:p-6 max-w-sm mx-auto lg:mx-0 mb-8 lg:mb-0">
              <ProvenExpertSeal widgetContainerId="proSealWidget-hero" />
            </div>
          </div>
        </div>
      </section>

      {/* Weihnachtsgruß 2026/2027 – blendet sich nach dem 4. Januar selbst aus */}
      <Weihnachtsgruss />

      <ProjektHighlights />

      {/* Services Section */}
      <section className="py-20 bg-zinc-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Unsere Dienstleistungen</h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Wir bieten eine breite Palette von Drohnen-Dienstleistungen für verschiedene Branchen an
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="bg-zinc-800 rounded-lg overflow-hidden transition-transform hover:scale-[1.02] group">
              <div className="h-56 relative overflow-hidden">
                <Image
                  src="/3d-vermessung-kartierung-02.png"
                  alt="3D-Punktwolke und Vermessung eines Gebäudes mit farblich hervorgehobenen Strukturen"
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-blue-400">3D-Vermessung und Kartierung</h3>
                <p className="text-gray-300 mb-4">
                  Präzise Geländemodelle und Karten für Ihre Projekte mit modernster Drohnentechnologie
                </p>
                <Link
                  href="/dienstleistungen#3d-vermessung"
                  className="flex items-center text-blue-400 font-medium group-hover:text-blue-300"
                >
                  Mehr erfahren <ChevronRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Service 2 */}
            <div className="bg-zinc-800 rounded-lg overflow-hidden transition-transform hover:scale-[1.02] group">
              <div className="h-56 relative overflow-hidden">
                <Image
                  src="/thermografie-03.png"
                  alt="Thermografische Luftaufnahme von Gebäuden und Solaranlagen zur Wärmeverlusterkennung"
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-blue-400">Thermografie</h3>
                <p className="text-gray-300 mb-4">
                  Wärmebildaufnahmen zur Erkennung von Wärmeverlusten, Defekten und Anomalien
                </p>
                <Link
                  href="/dienstleistungen#thermografie"
                  className="flex items-center text-blue-400 font-medium group-hover:text-blue-300"
                >
                  Mehr erfahren <ChevronRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Service 3 */}
            <div className="bg-zinc-800 rounded-lg overflow-hidden transition-transform hover:scale-[1.02] group">
              <div className="h-56 relative overflow-hidden">
                <Image
                  src="/industrie-inspektion-04.png"
                  alt="Drohneninspektion einer Industrieanlage und detaillierte Dachanalyse mit Schadensmarkierungen"
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-blue-400">Industrie Inspektionen</h3>
                <p className="text-gray-300 mb-4">
                  Inspektionen nach VDI Din-6200 für Industrieanlagen, Windkraftanlagen und mehr
                </p>
                <Link
                  href="/dienstleistungen#industrie-inspektionen"
                  className="flex items-center text-blue-400 font-medium group-hover:text-blue-300"
                >
                  Mehr erfahren <ChevronRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Service 4 */}
            <div className="bg-zinc-800 rounded-lg overflow-hidden transition-transform hover:scale-[1.02] group">
              <div className="h-56 relative overflow-hidden">
                <Image
                  src="/drone-building-inspection.png"
                  alt="Drohnengestützte Inspektion eines Gebäudes zur Analyse von Dach und Fassade"
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-blue-400">Bau und Immobilieninspektionen</h3>
                <p className="text-gray-300 mb-4">
                  Detaillierte Inspektionen von Gebäuden, Dächern und Fassaden ohne Gerüste
                </p>
                <Link
                  href="/dienstleistungen#bau-immobilien"
                  className="flex items-center text-blue-400 font-medium group-hover:text-blue-300"
                >
                  Mehr erfahren <ChevronRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Service 5 */}
            <div className="bg-zinc-800 rounded-lg overflow-hidden transition-transform hover:scale-[1.02] group">
              <div className="h-56 relative overflow-hidden">
                <Image
                  src="/indoor-inspection-drones.webp"
                  alt="Spezialisierte Indoor-Drohne für Inspektionen in Innenräumen und schwer zugänglichen Bereichen"
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-blue-400">Indoor-Flüge</h3>
                <p className="text-gray-300 mb-4">
                  Spezialisierte Drohnenflüge in Innenräumen für Inspektionen und Dokumentation
                </p>
                <Link
                  href="/dienstleistungen#indoor-fluge"
                  className="flex items-center text-blue-400 font-medium group-hover:text-blue-300"
                >
                  Mehr erfahren <ChevronRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Service 6 */}
            <div className="bg-zinc-800 rounded-lg overflow-hidden transition-transform hover:scale-[1.02] group">
              <div className="h-56 relative overflow-hidden">
                <Image
                  src="/dji-inspire-2.png"
                  alt="DJI Inspire 2 Drohne für professionelle Luftbildfotografie und Filmaufnahmen"
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-blue-400">Luftbildfotografie</h3>
                <p className="text-gray-300 mb-4">
                  Hochwertige Luftaufnahmen für Marketing, Dokumentation und Präsentationen
                </p>
                <Link
                  href="/dienstleistungen#luftbildfotografie"
                  className="flex items-center text-blue-400 font-medium group-hover:text-blue-300"
                >
                  Mehr erfahren <ChevronRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* References Section */}
      <section className="py-20 bg-zinc-800" id="references">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Unsere Kunden</h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Wir sind stolz auf das Vertrauen, das uns unsere Kunden entgegenbringen
            </p>
          </div>

          <ReferencesCarousel />
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-zinc-900" id="testimonials">
        <div className="container mx-auto px-4">
          <TestimonialsCarousel />
        </div>
      </section>

      <FAQSchema items={faqItems} />

      {/* FAQ Section */}
      <section className="py-20 bg-black" id="faq">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">Häufig gestellte Fragen</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {faqItems.map((item) => (
              <div key={item.question} className="bg-zinc-900 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-blue-400">{item.question}</h3>
                <p className="text-gray-300">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment Section */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Unsere Ausrüstung</h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Wir setzen auf modernste Drohnentechnologie für optimale Ergebnisse
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="relative h-[400px] md:h-[500px] rounded-lg overflow-hidden">
              <Image
                src="/MAVIC3Enterprise.jpg"
                alt="DJI Mavic 3 Enterprise Drohne - Kompakte und leistungsstarke Drohne für professionelle Einsätze"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-contain"
              />
            </div>
            <div>
              <h3 className="text-3xl font-bold mb-4 text-blue-400">Hochmoderne Drohnenflotte</h3>
              <p className="text-xl text-gray-300 mb-6">
                Unsere Drohnenflotte umfasst die neuesten Modelle führender Hersteller, darunter:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-zinc-800 p-4 rounded-lg">
                  <h4 className="font-semibold text-lg mb-2">DJI Mini 5 pro</h4>
                  <p className="text-gray-300 text-sm">Kompakte Drohne für flexible Einsätze</p>
                </div>
                <div className="bg-zinc-800 p-4 rounded-lg">
                  <h4 className="font-semibold text-lg mb-2">DJI Avata 2</h4>
                  <p className="text-gray-300 text-sm">FPV-Drohne für dynamische Aufnahmen</p>
                </div>
                <div className="bg-zinc-800 p-4 rounded-lg">
                  <h4 className="font-semibold text-lg mb-2">DJI Inspire 2</h4>
                  <p className="text-gray-300 text-sm">Professionelle Filmdrohne</p>
                </div>
                <div className="bg-zinc-800 p-4 rounded-lg">
                  <h4 className="font-semibold text-lg mb-2">DJI Mavic 3 Enterprise</h4>
                  <p className="text-gray-300 text-sm">Für professionelle Inspektionen</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <h3 className="text-3xl font-bold mb-4 text-blue-400">Spezialisierte Industriedrohnen</h3>
              <p className="text-xl text-gray-300 mb-6">
                Für anspruchsvolle Inspektionen und spezielle Einsätze nutzen wir:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-zinc-800 p-4 rounded-lg">
                  <h4 className="font-semibold text-lg mb-2">DJI Matrice M30T</h4>
                  <p className="text-gray-300 text-sm">Industriedrohne mit Wärmebildkamera</p>
                </div>
                <div className="bg-zinc-800 p-4 rounded-lg">
                  <h4 className="font-semibold text-lg mb-2">DJI Matrice 210 V2 RTK</h4>
                  <p className="text-gray-300 text-sm">
                    Präzise RTK-Positionierung für Brückeninspektionen und Vermessungen
                  </p>
                </div>
                <div className="bg-zinc-800 p-4 rounded-lg">
                  <h4 className="font-semibold text-lg mb-2">Autel Evo Lite 640T Enterprise</h4>
                  <p className="text-gray-300 text-sm">Thermografie und hochauflösende Aufnahmen</p>
                </div>
              </div>
            </div>
            <div className="relative h-[400px] md:h-[500px] rounded-lg overflow-hidden order-1 md:order-2">
              <Image
                src="/DJM30T.jpg"
                alt="DJI Matrice M30T Drohne - Industriedrohne mit Wärmebildkamera für professionelle Inspektionen"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-zinc-900" id="about">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Über Luftraum247</h2>
              <p className="text-xl text-gray-300 mb-6">
                Willkommen bei Luftraum247! Wir sind Ihr Partner aus der Vogelperspektive aus Hannover, Niedersachsen
                und für Sie deutschlandweit tätig.
              </p>
              <p className="text-xl text-gray-300 mb-6">
                Unser Unternehmen bietet eine breite Palette von Dienstleistungen für verschiedene Branchen an. Mit
                einer starken Basis in Drohnenkartierung, Bau- und Industrieinspektionen sowie Thermoinspektionen und
                Luftbildfotografie unterstützen wir Sie dabei, Ihre Projekte zu überwachen und zu dokumentieren.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white" asChild>
                  <Link href="/dienstleistungen">
                    Mehr über uns
                    <Schneehaube versatz={2} />
                  </Link>
                </Button>
              </div>
            </div>
            <div className="relative h-[400px] md:h-[500px] rounded-lg overflow-hidden">
              <Image
                src="/solar-farm-inspection.webp"
                alt="Luftraum247 Drohne bei der Inspektion einer Solaranlage - Professionelle Dienstleistung aus der Vogelperspektive"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Bereit für Ihre Drohneninspektion?</h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8">
            Kontaktieren Sie uns noch heute für ein unverbindliches Angebot oder eine Beratung zu Ihrem Projekt
          </p>
          <Button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-6 text-lg" asChild>
            <Link href="/kontakt#kontaktformular">
              Angebot in 24h anfordern
              <Schneehaube versatz={0} />
            </Link>
          </Button>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-12 bg-zinc-800">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex items-center">
              <Phone className="h-10 w-10 text-blue-400 mr-4" />
              <div>
                <h3 className="text-lg font-semibold mb-1">Telefon</h3>
                <p className="text-gray-300">Festnetz: +49 511 99922127</p>
                <p className="text-gray-300">Mobil: +49 163 1902432</p>
              </div>
            </div>
            <div className="flex items-center">
              <Mail className="h-10 w-10 text-blue-400 mr-4" />
              <div>
                <h3 className="text-lg font-semibold mb-1">E-Mail</h3>
                <p className="text-gray-300">info@luftraum247.de</p>
              </div>
            </div>
            <div className="flex items-center">
              <MapPin className="h-10 w-10 text-blue-400 mr-4" />
              <div>
                <h3 className="text-lg font-semibold mb-1">Standort</h3>
                <p className="text-gray-300">Schäfertrift 19, 30657 Hannover</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

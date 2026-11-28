import type { Metadata } from "next"
import { notFound } from "next/navigation"
import LeistungPage from "@/components/leistung-page"
import { getLeistung } from "@/lib/leistungen"

const leistung = getLeistung("indoor-inspektion")

export const metadata: Metadata = leistung
  ? {
      title: leistung.metaTitle,
      description: leistung.metaDescription,
      alternates: { canonical: "/indoor-inspektion" },
      openGraph: { title: leistung.metaTitle, description: leistung.metaDescription, images: [leistung.bild] },
    }
  : {}

export default function Page() {
  if (!leistung) notFound()
  return <LeistungPage leistung={leistung} />
}

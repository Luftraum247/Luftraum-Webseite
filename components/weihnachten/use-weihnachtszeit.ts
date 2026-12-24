"use client"

import { useEffect, useState } from "react"
import { istWeihnachtszeit } from "@/lib/weihnachten"

// Das Datum wird erst im Browser geprüft: Die Seiten werden beim Veröffentlichen
// fest erzeugt, eine Prüfung auf dem Server bliebe sonst auf dem Stand von damals.
export function useWeihnachtszeit(): boolean {
  const [aktiv, setAktiv] = useState(false)
  useEffect(() => {
    setAktiv(istWeihnachtszeit())
  }, [])
  return aktiv
}

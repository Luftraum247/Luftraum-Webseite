"use client"

import type { CSSProperties } from "react"
import { useWeihnachtszeit } from "./use-weihnachtszeit"

// Fester Startwert, damit die Flocken bei jedem Aufruf gleich verteilt sind.
function zufallsfolge(start: number) {
  let wert = start
  return () => {
    wert = (wert * 16807) % 2147483647
    return (wert - 1) / 2147483646
  }
}

const zufall = zufallsfolge(247)
const FLOCKEN = Array.from({ length: 36 }, () => {
  const groesse = 2 + zufall() * 4
  const dauer = 9 + zufall() * 12
  return {
    left: `${(zufall() * 100).toFixed(2)}%`,
    width: `${groesse.toFixed(1)}px`,
    height: `${groesse.toFixed(1)}px`,
    opacity: Number((0.25 + zufall() * 0.45).toFixed(2)),
    animationDuration: `${dauer.toFixed(1)}s`,
    animationDelay: `-${(zufall() * dauer).toFixed(1)}s`,
    "--schnee-drift": `${(zufall() * 80 - 40).toFixed(0)}px`,
  } as CSSProperties
})

// Dezenter Schneefall im Hintergrund eines Abschnitts. Der Abschnitt braucht
// `relative`, sein Inhalt `relative z-10`, damit der Schnee hinter dem Text liegt.
export default function Schneefall() {
  const aktiv = useWeihnachtszeit()
  if (!aktiv) return null

  return (
    <div aria-hidden="true" className="schneefall pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {FLOCKEN.map((stil, i) => (
        <span key={i} className="schneeflocke" style={stil} />
      ))}
    </div>
  )
}

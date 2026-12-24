"use client"

import type { CSSProperties } from "react"
import { useWeihnachtszeit } from "./use-weihnachtszeit"

// Brocken, die beim Schütteln herunterfallen: Startpunkt, Drift, Größe.
const BROCKEN = [
  [6, -16, 5],
  [20, -9, 4],
  [36, -5, 6],
  [52, 4, 4],
  [67, 7, 5],
  [82, 10, 4],
  [94, 17, 6],
] as const

// Schnee, der sich auf einem Knopf sammelt und ab und zu abgeschüttelt wird.
// Als letztes Kind in den Knopf setzen; Bewegung und Takt stehen in globals.css.
// `versatz` verschiebt den Takt, damit nicht alle Knöpfe gleichzeitig wackeln.
export default function Schneehaube({ versatz = 0 }: { versatz?: 0 | 1 | 2 }) {
  const aktiv = useWeihnachtszeit()
  if (!aktiv) return null

  return (
    <span aria-hidden="true" className="schneehaube" data-versatz={versatz}>
      <svg className="schneehaube-form" viewBox="0 0 100 14" preserveAspectRatio="none">
        <path
          d="M1 11 C0 6 6 4 11 5 C16 1 26 1 32 4 C39 0 51 0 57 3 C64 1 74 1 79 4 C86 2 100 4 99 11 C97 14 93 13 91 11 C87 11 85 14 81 13 C77 12 76 11 71 11 C64 11 63 14 58 13 C53 12 51 11 45 11 C39 11 38 13 33 13 C28 13 27 11 21 11 C15 11 14 14 9 13 C5 13 2 13 1 11 Z"
          fill="#f4f9ff"
        />
      </svg>
      {BROCKEN.map(([links, drift, groesse]) => (
        <span
          key={links}
          className="schneebrocken"
          style={{ left: `${links}%`, width: groesse, height: groesse, "--drift": `${drift}px` } as CSSProperties}
        />
      ))}
    </span>
  )
}

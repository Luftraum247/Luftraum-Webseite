// Weihnachts-Gestaltung 2026/2027: Schneefall und Grußkarte auf der Startseite.
// Sie schaltet sich nach dem 4. Januar 2027 von selbst ab; danach kann der Code entfernt werden.
const START = new Date(2026, 11, 1) // 1. Dezember 2026
const ENDE = new Date(2027, 0, 5) // bis einschließlich 4. Januar 2027

export function istWeihnachtszeit(jetzt: Date = new Date()): boolean {
  return jetzt >= START && jetzt < ENDE
}

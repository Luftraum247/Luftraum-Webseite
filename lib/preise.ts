// Preisübersicht: eine Quelle für die Seite /preise und für den Assistenten „Lotse“.
export type Zeile = { name: string; preis: string; info: string }
export type Gruppe = { titel: string; link?: string; zeilen: Zeile[] }

// Preise aus den Paketen auf /dienstleistungen
export const gruppen: Gruppe[] = [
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

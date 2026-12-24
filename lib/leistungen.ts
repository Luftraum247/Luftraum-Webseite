// Inhalte der Leistungsseiten. Alle Angaben (Pakete, Preise, Normen, Projekte)
// stammen aus den bestehenden Seiten /dienstleistungen und /projekte.

export type Paket = { name: string; preis: string; brutto?: string; text: string; punkte: string[] }
export type Faq = { question: string; answer: string }
export type Leistung = {
  slug: string
  navName: string
  metaTitle: string
  metaDescription: string
  h1: string
  intro: string
  abPreis: string
  bild: string
  bildAlt: string
  vorteile: { titel: string; text: string }[]
  einsatz: { titel: string; text: string }
  einsatzListe: string[]
  pakete: Paket[]
  referenz?: { titel: string; text: string; bild: string; bildAlt: string }
  faq: Faq[]
  verwandt: string[]
}

export const leistungen: Leistung[] = [
  {
    slug: "pv-thermografie",
    abPreis: "ab 199 € zzgl. MwSt.",
    navName: "PV-Thermografie",
    metaTitle: "PV-Thermografie per Drohne in Hannover & bundesweit | Luftraum247",
    metaDescription:
      "PV-Thermografie per Drohne nach DIN VDE V 0126-23-3: Hotspots, defekte Module und Verschmutzung erkennen. Ab 199 € netto, Gewerbe bis 100 kWp ab 549 € netto. Anfahrt bis 30 km frei.",
    h1: "PV-Thermografie per Drohne",
    intro:
      "Der Wechselrichter zeigt nur Summen. Ein einzelnes defektes Modul, eine überhitzte Bypass-Diode oder starke Verschmutzung fällt dort oft erst auf, wenn der Ertrag schon spürbar fehlt. Mit der Wärmebildkamera an der Drohne sehen wir jedes Modul einzeln: schnell, ohne Gerüst und ohne Ihre Anlage abzuschalten.",
    bild: "/solar-thermal-inspection.webp",
    bildAlt: "Wärmebild einer Photovoltaikanlage, aufgenommen per Drohne",
    vorteile: [
      {
        titel: "Jedes Modul im Blick",
        text: "Hotspots, Zell- und Moduldefekte, ausgefallene Strings und Verschmutzung werden im Wärmebild sichtbar, modulgenau verortet.",
      },
      {
        titel: "Normgerecht dokumentiert",
        text: "Thermografie nach DIN VDE V 0126-23-3 mit mehrseitigem PDF-Protokoll. Belastbar gegenüber Hersteller, Versicherung und Betriebsführung.",
      },
      {
        titel: "Kein Gerüst, kein Stillstand",
        text: "Die Befliegung läuft während des normalen Betriebs. Niemand muss auf das Dach.",
      },
    ],
    einsatz: {
      titel: "Wann sich eine PV-Thermografie lohnt",
      text: "Besonders sinnvoll ist sie, wenn der Ertrag ohne erkennbaren Grund sinkt, vor Ablauf der Modulgarantie, nach Sturm oder Hagel, bei Kauf oder Verkauf einer Anlage und als regelmäßige Prüfung für gewerbliche Anlagen.",
    },
    einsatzListe: [
      "Ertragsverlust ohne Fehlermeldung des Wechselrichters",
      "Garantie- und Gewährleistungsnachweise gegenüber dem Hersteller",
      "Zustandsprüfung nach Unwetter",
      "Abnahme neuer Anlagen und Prüfung vor Kauf oder Verkauf",
      "Regelmäßige Inspektion gewerblicher Dach- und Freiflächenanlagen",
    ],
    pakete: [
      {
        name: "PV-Thermografie Basis",
        preis: "Ab 199 € privat / ab 299 € gewerblich, zzgl. MwSt.",
        brutto: "Inkl. 19 % MwSt.: ab 236,81 € privat / ab 355,81 € gewerblich",
        text: "Für Einfamilienhäuser und Kleingewerbe mit 0–20 kWp nach DIN VDE V 0126-23-3. Der Preis richtet sich nach der Anlagengröße in kWp.",
        punkte: [
          "Thermografische Inspektion der kompletten Anlage",
          "Nachbearbeitung der Wärmebildaufnahmen",
          "Mehrseitiges PDF-Übergabeprotokoll",
          "Hotspot-Identifikation",
          "Handlungsempfehlungen",
        ],
      },
      {
        name: "PV-Thermografie Gewerbe",
        preis: "Ab 549 € zzgl. MwSt.",
        brutto: "653,31 € inkl. 19 % MwSt.",
        text: "Für gewerbliche Dachanlagen von 21 bis 100 kWp nach DIN VDE V 0126-23-3. Größere Anlagen auf Anfrage.",
        punkte: [
          "Thermografische Inspektion der kompletten Anlage",
          "Hotspot-Identifikation mit Modulzuordnung",
          "Mehrseitiges PDF-Übergabeprotokoll",
          "Handlungsempfehlungen",
          "10 % Kombi-Rabatt mit Reinigung oder Wartungsvertrag",
        ],
      },
      {
        name: "Solar Care Plus",
        preis: "Preis nach Anfrage",
        text: "Das Rundum-Paket für gewerbliche Anlagen: Thermografie, Reinigung und Prüfung aus einer Hand.",
        punkte: [
          "Drohnengestützte Thermografie mit DJI Matrice M30T",
          "3D-Thermografie-Modell Ihrer Anlage",
          "Professionelle Wartung und Reinigung",
          "Elektrotechnische Prüfung durch zertifizierte Partner",
          "Flexible Wartungsverträge",
          "10 % Kombi-Rabatt auf Thermografie + Reinigung oder bei Wartungsvertrag",
        ],
      },
    ],
    referenz: {
      titel: "Referenz: Solar Care Plus bei Bahlsen",
      text: "Bei Bahlsen haben wir Thermografie, VDE 0126-23-1-konforme Prüfung und Reinigung kombiniert. Ergebnis: Der Hotspot-Faktor sank von 100 auf 15, eine Verbesserung um 85 %. Rund 60 % der Probleme gingen auf Verschmutzung zurück. Für defekte Module haben wir die Garantieabwicklung übernommen.",
      bild: "/ProjektBahlsen1.JPEG",
      bildAlt: "PV-Anlage auf dem Dach von Bahlsen bei der Inspektion durch Luftraum247",
    },
    faq: [
      {
        question: "Was kostet eine PV-Thermografie per Drohne?",
        answer:
          "Das Basis-Paket für Anlagen bis 20 kWp beginnt bei 199 € für Privatkunden und 299 € für Gewerbekunden, jeweils zzgl. 19 % MwSt. Gewerbliche Anlagen von 21 bis 100 kWp prüfen wir ab 549 € zzgl. MwSt. Für größere Anlagen und Solar Care Plus erstellen wir ein individuelles Angebot, in der Regel innerhalb von 24–48 Stunden. In Kombination mit Reinigung oder Wartungsvertrag erhalten Sie 10 % Rabatt.",
      },
      {
        question: "Was erkennt die Thermografie, was der Wechselrichter nicht meldet?",
        answer:
          "Der Wechselrichter misst Summenwerte ganzer Strings. Einzelne überhitzte Zellen, defekte Bypass-Dioden, Glasbruch oder starke Verschmutzung an einzelnen Modulen gehen darin unter. Im Wärmebild sind diese Stellen als Temperaturunterschiede sichtbar und lassen sich modulgenau zuordnen.",
      },
      {
        question: "Nach welcher Norm arbeiten Sie?",
        answer:
          "Die PV-Thermografie führen wir nach DIN VDE V 0126-23-3 durch. Sie erhalten ein mehrseitiges PDF-Protokoll mit den Befunden und Handlungsempfehlungen.",
      },
      {
        question: "Muss die Anlage für die Inspektion abgeschaltet werden?",
        answer:
          "Nein. Für aussagekräftige Wärmebilder muss die Anlage im Gegenteil in Betrieb sein und ausreichend Sonneneinstrahlung haben. Den Termin stimmen wir deshalb auf das Wetter ab.",
      },
      {
        question: "Bieten Sie auch die Reinigung der Module an?",
        answer:
          "Ja. Im Paket Solar Care Plus kombinieren wir Thermografie, Reinigung und elektrotechnische Prüfung durch zertifizierte Partner. Bei Bahlsen war Verschmutzung für rund 60 % der Probleme verantwortlich.",
      },
    ],
    verwandt: ["dachinspektion-drohne", "drohnenvermessung"],
  },
  {
    slug: "dachinspektion-drohne",
    abPreis: "ab 299 € zzgl. MwSt.",
    navName: "Dach- & Gebäudeinspektion",
    metaTitle: "Dachinspektion & Gebäudeinspektion mit Drohne | Luftraum247 Hannover",
    metaDescription:
      "Dach-, Fassaden- und Gebäudeinspektion per Drohne ohne Gerüst, auch nach VDI 6200. Hochauflösende Bilder, klarer Bericht. Immobilien-Inspektion ab 299 €, VDI 6200 ab 449 € (netto).",
    h1: "Dachinspektion und Gebäudeinspektion mit Drohne",
    intro:
      "Ein Gerüst oder eine Hebebühne kostet Zeit, Geld und Genehmigungen, und von unten sieht man ein Flachdach trotzdem nicht. Mit der Drohne erfassen wir Dächer, Fassaden und ganze Hallen in hoher Auflösung, dokumentieren Schäden nachvollziehbar und liefern Ihnen eine Grundlage für Reparatur, Versicherung oder Bauwerksprüfung.",
    bild: "/drone-building-inspection.png",
    bildAlt: "Drohne bei der Inspektion eines Gebäudedachs",
    vorteile: [
      {
        titel: "Ohne Gerüst und Absturzrisiko",
        text: "Niemand muss aufs Dach. Das spart Gerüstkosten und schützt Ihr Personal.",
      },
      {
        titel: "Auch große Flächen schnell",
        text: "Hallendächer mit zehntausenden Quadratmetern erfassen wir in kurzer Zeit, bei VW Nutzfahrzeuge waren es 30.000 m².",
      },
      {
        titel: "Dokumentation, die trägt",
        text: "VDI 6200-konforme Dokumentation für Bauwerksprüfungen und Bildberichte für Versicherung und Instandhaltung.",
      },
    ],
    einsatz: {
      titel: "Typische Einsätze",
      text: "Wir prüfen Dächer und Fassaden von Wohn- und Gewerbeimmobilien ebenso wie große Industriehallen und Infrastrukturbauwerke.",
    },
    einsatzListe: [
      "Dachinspektion nach Sturm oder Hagel, Versicherungsdokumentation",
      "Fassadeninspektion und Schadensbegutachtung",
      "Bauwerksprüfung nach VDI 6200 für Hallen und Gewerbebauten",
      "Immobilienbewertung, Kaufberatung und Baufortschrittsdokumentation",
      "Gebäude-Thermografie zur Suche nach Wärmeverlusten",
    ],
    pakete: [
      {
        name: "Immobilien-Inspektion",
        preis: "Ab 299 € zzgl. MwSt.",
        brutto: "355,81 € inkl. 19 % MwSt.",
        text: "Detaillierte Gebäudeinspektion ohne Gerüst für Bewertung, Kauf und Schadensbegutachtung.",
        punkte: [
          "Dach- und Fassadeninspektion",
          "Schadensbegutachtung",
          "Versicherungsdokumentation",
          "Baufortschrittsdokumentation",
          "Kaufberatung und Immobilienbewertung",
        ],
      },
      {
        name: "Bauwerksprüfung nach VDI 6200",
        preis: "Ab 449 € zzgl. MwSt.",
        brutto: "534,31 € inkl. 19 % MwSt.",
        text: "Normgerechte Prüfung von Hallen und Gewerbebauten mit Drohnentechnik.",
        punkte: [
          "Systematische Überprüfung der Standsicherheit",
          "Bewertung der Verkehrssicherheit",
          "Analyse der Dauerhaftigkeit baulicher Anlagen",
          "3D-Modellierung kritischer Bereiche",
          "VDI 6200-konforme Dokumentation",
        ],
      },
      {
        name: "Gebäude-Thermografie",
        preis: "Ab 389 € zzgl. MwSt.",
        brutto: "462,91 € inkl. 19 % MwSt.",
        text: "Wärmebildanalyse für Gebäude bis 5.000 m² zur Suche nach Wärmeverlusten.",
        punkte: [
          "Energieeffizienz-Analyse",
          "Bauabnahme und Sanierungsplanung",
          "Schadensprävention",
          "Immobilienbewertung",
        ],
      },
    ],
    referenz: {
      titel: "Referenz: Bauwerksprüfung nach VDI 6200 bei VW Nutzfahrzeuge",
      text: "Für VW Nutzfahrzeuge in Hannover haben wir 30.000 m² Hallendachfläche nach VDI 6200 geprüft, auch in schwer zugänglichen Bereichen mit der DJI Avata 2. Das Projekt wurde im Juni 2025 abgeschlossen.",
      bild: "/vw-nutzfahrzeuge-inspektion.jpg",
      bildAlt: "Hallendach bei VW Nutzfahrzeuge während der Drohneninspektion",
    },
    faq: [
      {
        question: "Was kostet eine Dachinspektion mit der Drohne?",
        answer:
          "Eine Immobilien-Inspektion mit Dach und Fassade beginnt bei 299 €, eine Bauwerksprüfung nach VDI 6200 bei 449 €, jeweils zzgl. 19 % MwSt. Der genaue Preis hängt von Größe und Zugänglichkeit des Gebäudes ab. Ihr Angebot erhalten Sie in der Regel innerhalb von 24–48 Stunden.",
      },
      {
        question: "Ist eine Drohne günstiger als ein Gerüst?",
        answer:
          "Meist ja, weil Gerüst, Hebebühne und Absperrungen entfallen und die Befliegung in kurzer Zeit erledigt ist. Ob eine Drohne für Ihren Fall reicht oder ob zusätzlich eine Prüfung vor Ort nötig ist, klären wir im Vorgespräch.",
      },
      {
        question: "Was ist eine Bauwerksprüfung nach VDI 6200?",
        answer:
          "Die Richtlinie VDI 6200 beschreibt die regelmäßige Überprüfung der Standsicherheit von Bauwerken. Mit der Drohne erfassen wir dafür Dachflächen und Tragwerk und liefern eine VDI 6200-konforme Dokumentation.",
      },
      {
        question: "Brauche ich eine Genehmigung für die Befliegung meines Gebäudes?",
        answer:
          "Nein, darum kümmern wir uns. Wir verfügen über alle notwendigen Genehmigungen und Versicherungen für gewerbliche Drohnenflüge und beantragen Sondergenehmigungen, etwa in Flughafennähe.",
      },
      {
        question: "Bei welchem Wetter können Sie fliegen?",
        answer:
          "Ideal ist trockenes Wetter mit Wind unter 8 m/s. Bei Regen, Schnee oder starkem Wind sind Flüge nur eingeschränkt möglich. Den Termin stimmen wir entsprechend mit Ihnen ab.",
      },
    ],
    verwandt: ["pv-thermografie", "drohnenvermessung"],
  },
  {
    slug: "drohnenvermessung",
    abPreis: "ab 399 € zzgl. MwSt.",
    navName: "3D-Vermessung",
    metaTitle: "Drohnenvermessung & 3D-Aufmaß mit RTK | Luftraum247 Hannover",
    metaDescription:
      "Drohnenvermessung mit RTK-Genauigkeit von ±2 cm: Orthomosaik ab 399 €, 3D-Modell ab 449 € (netto), Volumen- und Flächenberechnung. Für Bau, Planung und Bestand.",
    h1: "Drohnenvermessung und 3D-Aufmaß",
    intro:
      "Ein Bauleiter braucht aktuelle Flächen, Volumen und Bestandsdaten, und zwar schnell. Mit RTK-Drohnen erfassen wir Gelände, Baustellen und Gebäude in einem Flug und liefern daraus zentimetergenaue Orthomosaike, 3D-Modelle und digitale Aufmaße.",
    bild: "/3d-modell-schulcampus.jpg",
    bildAlt: "3D-Modell eines Schulcampus aus einer Drohnenvermessung von Luftraum247",
    vorteile: [
      {
        titel: "±2 cm Genauigkeit",
        text: "RTK-Technologie und vermessene Passpunkte (GCPs) sorgen für zentimetergenaue Ergebnisse.",
      },
      {
        titel: "Ein Flug, viele Daten",
        text: "Orthomosaik, 3D-Modell, Volumen und Flächen aus einer Befliegung, ohne dass jemand das Gelände abgehen muss.",
      },
      {
        titel: "Selbst auswerten",
        text: "Über den Cloud-Zugang betrachten und messen Sie Ihre Modelle eigenständig nach.",
      },
    ],
    einsatz: {
      titel: "Wofür unsere Kunden die Vermessung nutzen",
      text: "Von der Baustellendokumentation über Erdmassen- und Haldenberechnung bis zum digitalen Bestandsmodell eines Gebäudes.",
    },
    einsatzListe: [
      "Baufortschritt und Baustellendokumentation",
      "Volumenberechnung von Halden, Aushub und Füllmengen",
      "Digitales Geländemodell (DEM) und Flächenberechnung",
      "3D-Bestandsmodelle von Gebäuden und Anlagen",
      "Grundlagen für Planung, Ausschreibung und Abrechnung",
    ],
    pakete: [
      {
        name: "2D-Paket",
        preis: "Ab 399 € zzgl. MwSt.",
        brutto: "474,81 € inkl. 19 % MwSt.",
        text: "2D-Orthomosaik mit RTK-Technologie, Preisstaffelung nach Flächengröße.",
        punkte: [
          "RTK-Technologie mit ±2 cm Genauigkeit",
          "Vermessung von Passpunkten (GCPs) enthalten",
          "Cloud-Zugang zur eigenen Flächenauswertung",
          "Erfassung von Baugrenzen und Störflächen",
        ],
      },
      {
        name: "3D-Paket",
        preis: "Ab 449 € zzgl. MwSt.",
        brutto: "534,31 € inkl. 19 % MwSt.",
        text: "3D-Modelle für Dokumentation und Analyse, Preisstaffelung nach Flächen- bzw. Gebäudegröße.",
        punkte: [
          "RTK-Technologie mit ±2 cm Genauigkeit",
          "Vermessung von Passpunkten (GCPs) enthalten",
          "Cloud-Zugang zur Betrachtung und Bearbeitung",
          "Erfassung von Baugrenzen und Störflächen",
        ],
      },
      {
        name: "3D Digitales Aufmaß",
        preis: "Auf Anfrage",
        text: "Flächen-, Volumen- und Füllmengenberechnung sowie digitales Geländemodell (DEM), auch in regelmäßigen Intervallen.",
        punkte: [
          "RTK-Technologie mit ±2 cm Genauigkeit",
          "Vermessung von Passpunkten (GCPs) enthalten",
          "Cloud-Zugang zur eigenständigen Volumenbestimmung",
          "Preis abhängig vom Inspektionsintervall",
        ],
      },
    ],
    faq: [
      {
        question: "Wie genau ist eine Drohnenvermessung?",
        answer:
          "Mit RTK-Technologie und vermessenen Passpunkten erreichen wir eine Genauigkeit von ±2 cm.",
      },
      {
        question: "Was kostet eine Drohnenvermessung?",
        answer:
          "Ein 2D-Orthomosaik beginnt bei 399 €, ein 3D-Modell bei 449 €, jeweils zzgl. 19 % MwSt. Digitale Aufmaße mit Volumenberechnung bieten wir auf Anfrage an, der Preis hängt von Fläche und Intervall ab.",
      },
      {
        question: "In welchen Formaten erhalte ich die Daten?",
        answer:
          "Karten liefern wir als GeoTIFF oder PDF, 3D-Modelle als OBJ oder FBX, Bilder als JPG oder PNG. Andere Formate sind auf Anfrage möglich. Zusätzlich erhalten Sie einen Cloud-Zugang zur eigenen Auswertung.",
      },
      {
        question: "Ersetzt die Drohnenvermessung einen Vermesser?",
        answer:
          "Für Baufortschritt, Volumen, Flächen und Bestandsmodelle ist sie eine schnelle und genaue Alternative. Amtliche Vermessungen, etwa für das Liegenschaftskataster, bleiben öffentlich bestellten Vermessungsingenieuren vorbehalten.",
      },
    ],
    verwandt: ["dachinspektion-drohne", "indoor-inspektion"],
  },
  {
    slug: "indoor-inspektion",
    abPreis: "ab 299 € zzgl. MwSt.",
    navName: "Indoor-Inspektion & Rauchmelder",
    metaTitle: "Indoor-Drohneninspektion & Rauchmelderprüfung DIN 14676 | Luftraum247",
    metaDescription:
      "Drohneninspektion in Hallen, Lagern und schwer zugänglichen Räumen ab 399 € und Rauchmelderprüfung nach DIN 14676 als Hybrid-Lösung ab 299 € (netto). Ohne Hubsteiger, ohne langen Stillstand.",
    h1: "Indoor-Inspektion und Rauchmelderprüfung per Drohne",
    intro:
      "In Industriehallen und Lagern hängen Dachkonstruktion, Leitungen und Rauchmelder oft viele Meter hoch. Statt Hubsteiger und Absperrung fliegen wir mit speziellen Indoor-Drohnen dorthin, dokumentieren den Zustand und halten den Betrieb so wenig wie möglich auf.",
    bild: "/indoor-drone-flight.png",
    bildAlt: "Indoor-Drohne bei einem Inspektionsflug in einer Industriehalle",
    vorteile: [
      {
        titel: "Kaum Betriebsunterbrechung",
        text: "Kein Hubsteiger zwischen Regalen und Maschinen, kurze Flugzeiten statt langer Sperrungen.",
      },
      {
        titel: "Schwer zugängliche Bereiche",
        text: "Dachkonstruktionen, Kranbahnen, Schächte und enge Räume erreichen wir mit wendigen Indoor-Drohnen wie der DJI Avata 2.",
      },
      {
        titel: "Normgerechte Rauchmelderprüfung",
        text: "Hybrid-Lösung nach DIN 14676: Drohnengestützte Ersterfassung, digitales Melderkataster und gezielte manuelle Prüfung.",
      },
    ],
    einsatz: {
      titel: "Wo wir drinnen fliegen",
      text: "Unsere Indoor-Einsätze reichen von der Bestandsaufnahme großer Hallen bis zur regelmäßigen Prüfung von Rauchwarnmeldern in Großbetrieben.",
    },
    einsatzListe: [
      "Industriehallen, Lager und Logistikzentren",
      "Dachkonstruktionen und schwer zugängliche Bereiche",
      "Bestandsaufnahmen und Sicherheitsinspektionen",
      "Dokumentation für Versicherungen",
      "Rauchmelderprüfung nach DIN 14676 in Großbetrieben",
    ],
    pakete: [
      {
        name: "Indoor-Inspektion Basic",
        preis: "Ab 399 € zzgl. MwSt.",
        brutto: "474,81 € inkl. 19 % MwSt.",
        text: "Grundpaket für Inspektion und Dokumentation in Innenräumen.",
        punkte: [
          "Industriehallen, Lager und Logistikzentren",
          "Schwer zugängliche Bereiche",
          "Bestandsaufnahmen und Sicherheitsinspektionen",
          "Dokumentation für Versicherungen",
        ],
      },
      {
        name: "Rauchmelderprüfung nach DIN 14676",
        preis: "Ab 299 € zzgl. MwSt.",
        brutto: "355,81 € inkl. 19 % MwSt.",
        text: "Hybrid-Lösung für Großbetriebe mit minimaler Betriebsstörung.",
        punkte: [
          "Drohnengestützte Ersterfassung",
          "Digitales Melderkataster",
          "Gezielte manuelle Prüfung",
          "DIN 14676-konforme Dokumentation",
          "Sofortige Mängelbehebung und Wartungsempfehlungen",
        ],
      },
    ],
    faq: [
      {
        question: "Wie funktioniert die Rauchmelderprüfung mit Drohne?",
        answer:
          "Wir kombinieren beides: Die Drohne erfasst alle Melder und erstellt ein digitales Melderkataster. Die normgerechte Prüfung nach DIN 14676 erfolgt anschließend gezielt manuell. So sparen Sie Zeit bei der Erfassung und erhalten eine vollständige Dokumentation.",
      },
      {
        question: "Was kostet eine Indoor-Inspektion?",
        answer:
          "Die Indoor-Inspektion Basic beginnt bei 399 €, die Rauchmelderprüfung nach DIN 14676 bei 299 €, jeweils zzgl. 19 % MwSt. Der genaue Preis hängt von Hallengröße und Anzahl der Melder ab.",
      },
      {
        question: "Muss der Betrieb während der Inspektion ruhen?",
        answer:
          "In der Regel nicht vollständig. Wir stimmen die Flugbereiche und Zeiten mit Ihnen ab, damit der laufende Betrieb möglichst wenig gestört wird.",
      },
      {
        question: "Ist der Drohnenflug in der Halle sicher?",
        answer:
          "Wir setzen kleine, wendige Indoor-Drohnen ein, planen die Flugbereiche vorab mit Ihnen und sind bis 5 Mio. € versichert.",
      },
    ],
    verwandt: ["dachinspektion-drohne", "pv-thermografie"],
  },
]

export const getLeistung = (slug: string) => leistungen.find((l) => l.slug === slug)

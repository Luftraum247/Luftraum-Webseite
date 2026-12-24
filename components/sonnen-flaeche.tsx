import { SunMedium } from "lucide-react"

// Gestaltete Fläche für PV-Projekte, zu denen noch kein eigenes Foto vorliegt.
// Füllt den umgebenden Kasten (`relative overflow-hidden`) aus.
export default function SonnenFlaeche() {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden bg-gradient-to-br from-blue-700 to-[#071a33]">
      <SunMedium
        strokeWidth={1}
        className="absolute -right-6 -top-6 h-48 w-48 text-cyan-300/40 transition-transform duration-500 group-hover:rotate-45"
      />
    </div>
  )
}

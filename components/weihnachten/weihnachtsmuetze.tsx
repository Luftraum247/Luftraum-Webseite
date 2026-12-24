// Rote Weihnachtsmütze als Auflage für das Logo (nur in der Weihnachtszeit eingeblendet).
export default function Weihnachtsmuetze({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 56" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <path d="M7 43C9 22 25 6 43 8c9 1 15 8 17 18-6-6-12-6-16-2 6 6 10 13 11 19z" fill="#d81e2c" />
      <path d="M44 24c-8-3-20 2-28 19h-9C9 22 25 6 43 8c-6 2-4 11 1 16z" fill="#b3141f" opacity=".45" />
      <rect x="3" y="39" width="56" height="13" rx="6.5" fill="#fff" />
      <circle cx="59" cy="28" r="6.5" fill="#fff" />
    </svg>
  )
}

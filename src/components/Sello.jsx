import { useId } from 'react'

// Sello circular inspirado en su logotipo (texto en anillo + taza + Carpe Diem).
// Reemplazar por el vector oficial cuando el café lo comparta.
export default function Sello({ size = 56, className = '', tinta = 'currentColor', fondo = 'none', texto = 'EL CAFÉ DE LOS POETAS MUERTOS · CARPE DIEM · ' }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 120 120" role="img" aria-label="Sello de El Café de los Poetas Muertos">
      <defs>
        <path id={`anillo-${id}`} d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
      </defs>
      <circle cx="60" cy="60" r="58" fill={fondo} stroke={tinta} strokeWidth="2.5" />
      <circle cx="60" cy="60" r="34" fill="none" stroke={tinta} strokeWidth="1.5" />
      <text fill={tinta} fontFamily="'Courier Prime', monospace" fontWeight="700" fontSize="9.6" letterSpacing="0.8">
        <textPath href={`#anillo-${id}`} textLength="274" lengthAdjust="spacingAndGlyphs">{texto}</textPath>
      </text>
      {/* taza */}
      <path d="M44 50h28v14c0 7-5 12-12 12h-4c-7 0-12-5-12-12z" fill="none" stroke={tinta} strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M72 54h4a5 5 0 0 1 0 10h-4" fill="none" stroke={tinta} strokeWidth="2.6" />
      <path d="M52 44c-2-3 2-5 0-8M60 44c-2-3 2-5 0-8M68 44c-2-3 2-5 0-8" fill="none" stroke={tinta} strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

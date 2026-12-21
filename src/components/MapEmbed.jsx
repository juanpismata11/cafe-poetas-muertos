import { useEffect, useState } from 'react'
import s from './MapEmbed.module.css'

// Escritorio: mapa de Google embebido, tal cual (el cliente pidió el mapa sin filtros).
// Celular: tarjeta de ubicación [plano de papel]: el bulevar Vasco de Quiroga dibujado
// en tinta con su raya amarilla de Carpe Diem, las manzanas de Las Fuentes en papel viejo,
// letreros tecleados y un pin amarillo con la taza del sello que se hunde como tecla.
// Abajo, una ficha con la dirección y botones para abrir Google Maps o Waze.
// En el celular la gente abre la app de mapas de todos modos, y así evitamos que
// el iframe de Google se dibuje mal.
const MOBILE = '(max-width: 767px)'

function useMobile() {
  const [m, setM] = useState(() => typeof window !== 'undefined' && window.matchMedia(MOBILE).matches)
  useEffect(() => {
    const mq = window.matchMedia(MOBILE)
    const on = () => setM(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return m
}

function queryFrom(src) {
  try {
    return new URL(src).searchParams.get('q') || ''
  } catch {
    return ''
  }
}

// Manzanas de la colonia, en el marco ya girado del bulevar (que corre horizontal en y=196).
const COLS = [-260, -128, 4, 136, 268, 400, 532]
const FILAS = [
  [-150, 108], // dos filas al norte del bulevar
  [-20, 190],
  [241, 110], // dos filas al sur
  [373, 120],
]

// El plano, dibujado. El pin cae en (200, 180) del viewBox: el centro.
function Plano() {
  return (
    <svg className={s.plano} viewBox="0 0 400 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="400" height="360" fill="var(--papel)" />
      <g transform="rotate(-17.66 200 196)">
        {/* manzanas en papel viejo, con el trazo fino de un plano a pluma */}
        <g fill="var(--papel-2)" stroke="var(--tinta)" strokeOpacity=".22" strokeWidth="1.2">
          {FILAS.map(([y, h]) =>
            COLS.map((x) => <rect key={`${x}-${y}`} x={x} y={y} width="110" height={h} rx="4" />),
          )}
        </g>
        {/* la casa de ladrillo, junto al bulevar */}
        <rect x="192" y="140" width="46" height="30" rx="2" fill="var(--ladrillo)" stroke="var(--tinta)" strokeWidth="1.5" />
        <path d="M198 140 v30 M206 140 v30 M214 140 v30 M222 140 v30 M230 140 v30" stroke="var(--ladrillo-osc)" strokeWidth="1" />
        {/* Blvr. Vasco de Quiroga: tinta con la raya del póster */}
        <rect x="-400" y="173" width="1200" height="46" fill="var(--tinta)" />
        <path d="M-400 196 H800" stroke="var(--carpe)" strokeWidth="3" strokeDasharray="14 12" />
        {/* árboles de banqueta, verde vitral */}
        <g fill="var(--vitral)" stroke="var(--tinta)" strokeWidth="1.2">
          {[-60, 30, 110, 290, 370, 450].map((x) => (
            <circle key={x} cx={x} cy="230" r="6" />
          ))}
        </g>
        {/* letrero del bulevar: tira de papel tecleada, pegada con cinta, en la banqueta norte */}
        <g fontFamily="var(--f-tecla)" fontWeight="700" fontSize="11" letterSpacing="1" fill="var(--tinta)">
          <g transform="translate(28 140)">
            <rect width="152" height="22" fill="var(--papel)" stroke="var(--tinta)" strokeWidth="2" />
            <rect x="61" y="-5" width="30" height="9" fill="var(--frappe)" opacity=".7" />
            <text x="76" y="15" textAnchor="middle">BLVR. VASCO DE QUIROGA</text>
          </g>
        </g>
      </g>
      {/* la colonia, como nota al margen */}
      <text x="292" y="58" textAnchor="middle" fontFamily="var(--f-texto)" fontStyle="italic" fontSize="17" fill="var(--gris-tinta)" transform="rotate(-6 292 58)">
        Las Fuentes
      </text>
    </svg>
  )
}

// Pin amarillo Carpe Diem con la taza del sello; el vapor sube.
function Pin() {
  return (
    <svg className={s.pinSvg} width="58" height="76" viewBox="0 0 58 76" aria-hidden="true">
      <path d="M29 3C15 3 5 13 5 27c0 19 24 46 24 46s24-27 24-46C53 13 43 3 29 3z" fill="var(--carpe)" stroke="var(--tinta)" strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="29" cy="27" r="16" fill="var(--tinta)" />
      <g fill="none" stroke="var(--carpe)" strokeWidth="2.2" strokeLinejoin="round">
        <path d="M20 25h15v7c0 4-3 6.5-6.5 6.5h-2C23 38.5 20 36 20 32z" />
        <path d="M35 27h2a3 3 0 0 1 0 6h-2" />
      </g>
      <g className={s.vapor} fill="none" stroke="var(--papel)" strokeWidth="1.4" strokeLinecap="round">
        <path d="M24 21c-1.5-2 1.5-3.5 0-5.5" />
        <path d="M28 21c-1.5-2 1.5-3.5 0-5.5" />
        <path d="M32 21c-1.5-2 1.5-3.5 0-5.5" />
      </g>
    </svg>
  )
}

function LocationCard({ q, label, link, title }) {
  const gmaps = link || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`
  const waze = `https://waze.com/ul?q=${encodeURIComponent(q)}&navigate=yes`
  return (
    <div className={`grano ${s.card}`} role="group" aria-label={title || 'Ubicación'}>
      <Plano />
      <div className={s.pin}>
        <Pin />
      </div>
      <div className={s.ficha}>
        <p className={`ficha ${s.etiqueta}`}>Aquí nos leemos</p>
        <p className={s.addr}>{label || q}</p>
        <div className={s.btns}>
          <a className={`btn ${s.grow}`} href={gmaps} target="_blank" rel="noopener noreferrer">Google Maps</a>
          <a className="btn btn--papel" href={waze} target="_blank" rel="noopener noreferrer">Waze</a>
        </div>
      </div>
    </div>
  )
}

export default function MapEmbed({ src, title, label, link, className, ...rest }) {
  const mobile = useMobile()
  const q = queryFrom(src)
  if (mobile && q) return <LocationCard q={q} label={label} link={link} title={title} />
  return <iframe title={title} src={src} className={className} {...rest} />
}

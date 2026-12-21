import { SHOW_PREVIEW } from '../config.js'
import s from './PreviewWatermark.module.css'

const filas = Array.from({ length: 14 })
const palabras = Array.from({ length: 8 })

// Cada PREVIEW lleva la firma del estudio debajo.
function Marca() {
  return (
    <span style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', lineHeight: 1 }}>
      PREVIEW
      <span style={{ fontSize: '0.32em', letterSpacing: '0.28em', fontWeight: 700, marginTop: '0.4em' }}>JP Studio</span>
    </span>
  )
}

export default function PreviewWatermark() {
  if (!SHOW_PREVIEW) return null
  return (
    <div className={s.capa} aria-hidden="true">
      <div className={s.giro}>
        {filas.map((_, i) => (
          <p key={i} className={s.fila} style={{ marginLeft: i % 2 ? '-6em' : '0' }}>
            {palabras.map((_, j) => <Marca key={j} />)}
          </p>
        ))}
      </div>
    </div>
  )
}

import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import s from './Tecleo.module.css'

// Pilar 2: el verso se teclea letra por letra, con cursor.
export default function Tecleo({ texto, as: Tag = 'p', className = '', velocidad = 38 }) {
  const ref = useRef(null)
  const visto = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const reducido = useReducedMotion()
  const [n, setN] = useState(0)

  useEffect(() => {
    setN(0)
  }, [texto])

  useEffect(() => {
    if (!visto) return
    if (reducido) {
      setN(texto.length)
      return
    }
    if (n >= texto.length) return
    const ch = texto[n - 1]
    const pausa = ch === ',' || ch === '.' || ch === '?' || ch === '¿' ? velocidad * 6 : velocidad
    const t = setTimeout(() => setN((v) => v + 1), pausa)
    return () => clearTimeout(t)
  }, [visto, n, texto, velocidad, reducido])

  const listo = n >= texto.length
  return (
    <Tag ref={ref} className={`${s.tecleo} ${className}`} aria-label={texto}>
      <span aria-hidden="true">
        <span>{texto.slice(0, n)}</span>
        <span className={`${s.cursor} ${listo ? s.parpadea : ''}`} />
        <span className={s.fantasma}>{texto.slice(n)}</span>
      </span>
    </Tag>
  )
}

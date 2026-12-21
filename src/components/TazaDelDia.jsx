import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { versos } from '../data/versos.js'
import s from './TazaDelDia.module.css'

// Pilar 4 · interacción firma: la taza con verso escrito a mano, como las del café.
export default function TazaDelDia() {
  const [i, setI] = useState(() => new Date().getDate() % versos.length)
  const v = versos[i]
  const otro = () => setI((n) => (n + 1) % versos.length)

  return (
    <div className={s.taza}>
      <div className={s.escena}>
        <AnimatePresence>
          <motion.svg
            key={`vapor-${i}`}
            className={s.vapor}
            viewBox="0 0 120 80"
            aria-hidden="true"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: [0, 0.9, 0], y: -18 }}
            transition={{ duration: 2.4, ease: 'easeOut' }}
          >
            <path d="M35 78c-10-14 10-20 0-36s8-22 2-40" />
            <path d="M60 78c-10-14 10-20 0-36s8-22 2-40" />
            <path d="M85 78c-10-14 10-20 0-36s8-22 2-40" />
          </motion.svg>
        </AnimatePresence>

        <div className={s.vaso}>
          <svg className={s.asa} viewBox="0 0 60 120" aria-hidden="true">
            <path d="M6 18c40-6 52 18 46 46S20 104 6 100" />
          </svg>
          <div className={s.cuerpo}>
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={i}
              className={s.verso}
              initial={{ opacity: 0, filter: 'blur(4px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              aria-live="polite"
            >
              <p>“{v.texto}”</p>
              <footer>{v.autor}</footer>
            </motion.blockquote>
          </AnimatePresence>
          </div>
        </div>
        <div className={s.plato} aria-hidden="true" />
      </div>
      <div className={s.pie}>
        <p className={s.nota}>
          {v.taza ? 'Este verso está escrito en una de nuestras tazas.' : 'Cada taza de la casa trae un verso distinto.'}
        </p>
        <button className="btn" onClick={otro}>
          Sírveme otro verso
        </button>
      </div>
    </div>
  )
}

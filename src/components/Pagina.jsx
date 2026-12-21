import { motion } from 'framer-motion'
import useTitulo from '../hooks/useTitulo.js'

// Pilar 2: la página entra como hoja que sube por el rodillo de la máquina.
export default function Pagina({ titulo, children }) {
  useTitulo(titulo)
  return (
    <motion.main
      id="contenido"
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.5, ease: [0.22, 0.8, 0.24, 1] }}
    >
      {children}
    </motion.main>
  )
}

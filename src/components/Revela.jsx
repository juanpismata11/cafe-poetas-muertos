import { motion } from 'framer-motion'

// Pilar 4: aparece como lectura, de arriba hacia abajo.
export default function Revela({ as = 'div', delay = 0, y = 22, className, children, ...rest }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 0.8, 0.24, 1] }}
      {...rest}
    >
      {children}
    </M>
  )
}

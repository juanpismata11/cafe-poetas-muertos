import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Sello from './Sello.jsx'
import { info, horario, fmtHora } from '../data/info.js'
import s from './Layout.module.css'

const rutas = [
  { to: '/carta', label: 'La carta' },
  { to: '/tertulias', label: 'Tertulias' },
  { to: '/la-casa', label: 'La casa' },
  { to: '/visitanos', label: 'Visítanos' },
]

export default function Layout({ children }) {
  const [abierto, setAbierto] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setAbierto(false), [pathname])
  useEffect(() => {
    document.body.style.overflow = abierto ? 'hidden' : ''
    const esc = (e) => e.key === 'Escape' && setAbierto(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [abierto])

  return (
    <>
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <header className={s.nav}>
        <div className={`wrap ${s.navIn}`}>
          <Link to="/" className={s.marca} aria-label="Inicio — El Café de los Poetas Muertos">
            <Sello size={42} tinta="var(--carpe)" />
            <span className={s.marcaTexto}>
              <small>El café de</small>
              los poetas muertos
            </span>
          </Link>
          <nav aria-label="Principal" className={s.links}>
            {rutas.map((r) => (
              <NavLink key={r.to} to={r.to} className={({ isActive }) => (isActive ? s.activo : undefined)}>
                {r.label}
              </NavLink>
            ))}
            <Link to="/tertulias#apartar" className={`btn ${s.navCta}`}>Aparta tu lugar</Link>
          </nav>
          <button
            className={s.hamburguesa}
            aria-expanded={abierto}
            aria-controls="menu-movil"
            onClick={() => setAbierto((v) => !v)}
          >
            <span className="visually-hidden">{abierto ? 'Cerrar menú' : 'Abrir menú'}</span>
            <span aria-hidden="true" className={s.lineas} data-abierto={abierto} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {abierto && (
          <motion.nav
            id="menu-movil"
            aria-label="Menú móvil"
            className={s.movil}
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.45, ease: [0.22, 0.8, 0.24, 1] }}
          >
            <ol>
              {[{ to: '/', label: 'Inicio' }, ...rutas].map((r, i) => (
                <motion.li
                  key={r.to}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12 + i * 0.06 }}
                >
                  <NavLink to={r.to} end>
                    <span className={s.num}>{String(i + 1).padStart(2, '0')}</span>
                    {r.label}
                  </NavLink>
                </motion.li>
              ))}
            </ol>
            <p className={s.movilVerso}>“Carpe diem.” — aprovecha la tarde.</p>
          </motion.nav>
        )}
      </AnimatePresence>

      {children}


      <footer className={s.pie}>
        <div className={`wrap ${s.pieIn}`}>
          <div className={s.pieMarca}>
            <Sello size={88} tinta="var(--carpe)" />
            <p className={s.pieLema}>Café + Poesía + Música</p>
            <p className={s.pieVerso}>Aquí los poetas están muertos. El café, no.</p>
          </div>
          <div>
            <h2 className={s.pieTit}>Dónde</h2>
            <address>
              {info.direccion}
              <br />
              Col. {info.colonia}, {info.cp}
              <br />
              {info.ciudad}
            </address>
            <a className="enlace" href={info.mapsUrl} target="_blank" rel="noreferrer">Cómo llegar</a>
          </div>
          <div>
            <h2 className={s.pieTit}>Cuándo</h2>
            <ul className={s.horas}>
              {horario.map((d) => (
                <li key={d.dia}>
                  <span>{d.dia.slice(0, 3)}</span>
                  <span>{d.abre ? `${fmtHora(d.abre)} – ${fmtHora(d.cierra)}` : d.nota}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={s.pieTit}>Escríbenos</h2>
            <ul className={s.redes}>
              <li><a href={info.instagram} target="_blank" rel="noreferrer">Instagram {info.instagramHandle}</a></li>
              <li><a href={`https://wa.me/${info.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp {info.whatsappVisible}</a></li>
              <li><Link to="/tertulias#apartar">Apúntate a leer</Link></li>
            </ul>
          </div>
        </div>
        <div className={`wrap ${s.colofon}`}>
          <span>© {new Date().getFullYear()} El Café de los Poetas Muertos · León, Gto.</span>
          <span>Hecho a máquina, con café de olla.</span>
        </div>
      </footer>
    </>
  )
}

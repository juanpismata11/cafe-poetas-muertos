import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Layout from './components/Layout.jsx'
import Inicio from './pages/Inicio.jsx'
import Carta from './pages/Carta.jsx'
import Tertulias from './pages/Tertulias.jsx'
import LaCasa from './pages/LaCasa.jsx'
import Visitanos from './pages/Visitanos.jsx'
import NoExiste from './pages/NoExiste.jsx'
import PreviewWatermark from './components/PreviewWatermark.jsx'

export default function App() {
  const location = useLocation()

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0)
      return
    }
    // espera a que la página nueva termine de entrar antes de saltar al ancla
    const t = setTimeout(() => {
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 650)
    return () => clearTimeout(t)
  }, [location.pathname, location.hash])

  return (
    <Layout>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Inicio />} />
          <Route path="/carta" element={<Carta />} />
          <Route path="/tertulias" element={<Tertulias />} />
          <Route path="/la-casa" element={<LaCasa />} />
          <Route path="/visitanos" element={<Visitanos />} />
          <Route path="*" element={<NoExiste />} />
        </Routes>
      </AnimatePresence>
      <PreviewWatermark />
    </Layout>
  )
}

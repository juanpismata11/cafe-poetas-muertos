import { Link } from 'react-router-dom'
import Pagina from '../components/Pagina.jsx'
import Tecleo from '../components/Tecleo.jsx'

export default function NoExiste() {
  return (
    <Pagina titulo="Página perdida">
      <section className="noche" style={{ minHeight: '70vh', display: 'grid', alignItems: 'center', padding: '4rem 0' }}>
        <div className="wrap">
          <p className="ficha" style={{ color: 'var(--carpe)' }}>Error 404</p>
          <h1 style={{ fontSize: 'var(--t-3xl)', margin: '1.5rem 0', maxWidth: '12ch' }}>
            ¡Oh capitán, mi capitán!
          </h1>
          <Tecleo
            texto="Esta página no existe. Súbete al pupitre y vuelve a empezar."
            className=""
            as="p"
          />
          <p style={{ marginTop: '2rem' }}>
            <Link className="btn" to="/">Volver al inicio</Link>
          </p>
        </div>
      </section>
    </Pagina>
  )
}

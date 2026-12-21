import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Pagina from '../components/Pagina.jsx'
import Arco from '../components/Arco.jsx'
import Revela from '../components/Revela.jsx'
import { categorias, temperaturas, pulpas } from '../data/menu.js'
import s from './Carta.module.css'

const filtros = [{ id: 'todo', label: 'Todo' }, ...temperaturas]

// Columnas fijas Caliente / Frío / Frappé, como en su carta impresa.
function Precios({ precios, temp }) {
  const lista = temperaturas.filter((t) => temp === 'todo' || temp === t.id)
  return (
    <dl className={s.precios} data-una={temp !== 'todo'}>
      {lista.map((t) => {
        const pr = precios[t.id]
        return (
          <div key={t.id} className={s.celda} data-temp={t.id} data-vacia={!pr}>
            <dt>{t.label}</dt>
            <dd>
              {pr ? (
                <>
                  {pr.m != null && (
                    <span><abbr title="Mediano">M</abbr> ${pr.m}</span>
                  )}
                  <span><abbr title="Grande">G</abbr> ${pr.g}</span>
                </>
              ) : (
                <span aria-label="No disponible">—</span>
              )}
            </dd>
          </div>
        )
      })}
    </dl>
  )
}

export default function Carta() {
  const [temp, setTemp] = useState('todo')
  const [activa, setActiva] = useState(categorias[0].id)
  const saltosRef = useRef(null)

  // Marca la categoría que estás leyendo y la mantiene visible en la barra de saltos (móvil).
  useEffect(() => {
    const io = new IntersectionObserver(
      (entradas) => {
        const vis = entradas.filter((e) => e.isIntersecting)
        if (vis.length) setActiva(vis[0].target.id)
      },
      { rootMargin: '-35% 0px -60% 0px' },
    )
    categorias.forEach((c) => {
      const el = document.getElementById(c.id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const nav = saltosRef.current
    const a = nav?.querySelector(`a[href="#${activa}"]`)
    if (!nav || !a || nav.scrollWidth <= nav.clientWidth) return
    nav.scrollTo({ left: a.offsetLeft - nav.offsetLeft - 8, behavior: 'smooth' })
  }, [activa])

  const visibles = categorias.map((c) => ({
    ...c,
    items: c.sencillo
      ? c.items
      : c.items.filter((it) => temp === 'todo' || it.precios[temp] || (it.sinPrecio && temp === 'todo')),
  }))

  return (
    <Pagina titulo="La carta">
      <header className={`noche ${s.cab}`}>
        <div className={`wrap ${s.cabIn}`}>
          <div>
            <p className="ficha" style={{ color: 'var(--carpe)' }}>La carta</p>
            <h1 className={s.h1}>
              Escrita a máquina, <em>servida en taza con verso.</em>
            </h1>
            <p className={s.lede}>
              Todo en tamaño <b>M</b> o <b>G</b>. Los colores son los de nuestra carta de siempre: rojo para lo
              caliente, azul para lo frío, mostaza para el frappé.
            </p>
          </div>
          <Revela className={s.cabFoto}>
            <Arco
              src={import.meta.env.BASE_URL + 'images/carta-maquina.jpg'}
              alt="Hoja de bebidas de autor metida en una máquina de escribir: Pizarnik, Bukowski, Cortázar, Borges, Alfonsina, Sabines, Whitman y Galeano"
              ratio="4 / 5"
              pos="50% 30%"
              eager
            />
          </Revela>
        </div>
      </header>

      <div className={s.barra}>
        <div className={`wrap ${s.barraIn}`}>
          <nav aria-label="Categorías de la carta" className={s.saltos} ref={saltosRef}>
            {categorias.map((c) => (
              <a key={c.id} href={`#${c.id}`} aria-current={activa === c.id ? 'true' : undefined}>{c.titulo}</a>
            ))}
          </nav>
          <div className={s.filtro} role="radiogroup" aria-label="Filtrar por temperatura">
            {filtros.map((f) => (
              <button
                key={f.id}
                role="radio"
                aria-checked={temp === f.id}
                data-temp={f.id}
                className={temp === f.id ? s.on : undefined}
                onClick={() => setTemp(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={`dia grano ${s.cuerpo}`}>
        <div className={`wrap ${s.cuerpoIn}`}>
          {visibles.map((c) => (
            <section key={c.id} id={c.id} className={`${s.cat} ${c.autor ? s.catAutor : ''}`} aria-labelledby={`t-${c.id}`}>
              <div className={s.catCab}>
                <h2 id={`t-${c.id}`}>{c.titulo}</h2>
                {c.nota && <p>{c.nota}</p>}
              </div>
              {c.items.length === 0 ? (
                <p className={s.vacio}>Nada de esta sección se sirve así. Prueba otra temperatura.</p>
              ) : (
                <ul className={s.lista}>
                  <AnimatePresence initial={false}>
                    {c.items.map((it) => (
                      <motion.li
                        key={it.nombre}
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className={s.item}
                      >
                        <div className={s.linea}>
                          <h3 className={s.nombre}>{it.nombre}</h3>
                          <span className={s.puntos} aria-hidden="true" />
                          {c.sencillo && (
                            <span className={s.precio}>{it.precio != null ? `$${it.precio}` : it.sinPrecio}</span>
                          )}
                        </div>
                        {it.receta && <p className={s.receta}>{it.receta}</p>}
                        {it.poeta && <p className={s.poeta}>{it.poeta}</p>}
                        {it.desc && <p className={s.desc}>{it.desc}</p>}
                        {!c.sencillo &&
                          (it.sinPrecio ? (
                            <p className={s.sinPrecio}>{it.sinPrecio}</p>
                          ) : (
                            <Precios precios={it.precios} temp={temp} />
                          ))}
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </section>
          ))}

          <section className={s.pulpas} aria-labelledby="t-pulpas">
            <h2 id="t-pulpas">Pulpas</h2>
            <p>Para smoothies, granizados y sodas italianas:</p>
            <p className={s.pulpasLista}>{pulpas.join(' · ')}</p>
          </section>

          <aside className={s.cierre}>
            <p className={s.cierreVerso}>¿Ya sabes qué vas a pedir? Ahora falta saber qué vas a leer.</p>
            <Link to="/tertulias#apartar" className="btn">Aparta tu lugar</Link>
          </aside>
        </div>
      </div>
    </Pagina>
  )
}

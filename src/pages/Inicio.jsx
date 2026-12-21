import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Pagina from '../components/Pagina.jsx'
import Arco from '../components/Arco.jsx'
import Revela from '../components/Revela.jsx'
import Tecleo from '../components/Tecleo.jsx'
import Sello from '../components/Sello.jsx'
import TazaDelDia from '../components/TazaDelDia.jsx'
import { info, estadoAhora } from '../data/info.js'
import { categorias } from '../data/menu.js'
import { proximos } from '../data/tertulias.js'
import s from './Inicio.module.css'

const autor = categorias.find((c) => c.id === 'autor')

export default function Inicio() {
  const estado = estadoAhora()
  const evento = proximos[0]

  return (
    <Pagina>
      {/* HERO — póster nocturno */}
      <section className={`noche ${s.hero}`}>
        <div className={`wrap ${s.heroIn}`}>
          <div className={s.heroTexto}>
            <p className={`ficha ${s.amarillo}`}>Las Fuentes · León, Gto.</p>
            <h1 className={s.h1}>
              <span>Aquí los poetas</span>
              <span>están muertos.</span>
              <em>El café, no.</em>
            </h1>
            <p className={s.lede}>
              Café, poesía y música en una casa de ladrillo y vitrales sobre Vasco de Quiroga. Pides un
              Pizarnik, te lo sirven en una taza con un verso escrito a mano, y Bukowski se ríe desde la pared.
            </p>
            <div className={s.acciones}>
              <Link to="/carta" className="btn">Ver la carta</Link>
              <Link to="/tertulias#apartar" className="btn btn--papel">Aparta tu lugar</Link>
            </div>
            <p className={s.estado} data-abierto={estado.abierto}>
              <span aria-hidden="true" className={s.foco} />
              {estado.texto}
            </p>
          </div>

          <div className={s.heroArte}>
            <motion.div
              className={s.arcoGrande}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 0.8, 0.24, 1] }}
            >
              <Arco
                src={import.meta.env.BASE_URL + 'images/malteadas-bukowski.jpg'}
                alt="Dos malteadas con canela sobre una mesa de madera; al fondo, el retrato de Bukowski riendo en un arco de ladrillo"
                ratio="4 / 5"
                pos="50% 40%"
                eager
              />
            </motion.div>
            <motion.div
              className={s.arcoChico}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 0.8, 0.24, 1] }}
            >
              <Arco
                src={import.meta.env.BASE_URL + 'images/mauricio-barra.jpg'}
                alt="Mauricio, con boina, preparando un pedido en la barra bajo tres focos colgados de cuerda"
                ratio="3 / 4"
                pos="50% 60%"
                vitral={false}
                eager
              />
            </motion.div>
            <motion.div
              className={s.sello}
              initial={{ opacity: 0, scale: 1.6, rotate: -30 }}
              animate={{ opacity: 1, scale: 1, rotate: -14 }}
              transition={{ duration: 0.45, delay: 0.9, ease: 'backOut' }}
            >
              <Sello size={118} tinta="var(--tinta)" fondo="var(--carpe)" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* BANDA — su lema, como en sus pósters */}
      <div className={s.banda} role="presentation">
        <div className={s.bandaIn}>
          <span>Café</span>
          <b aria-hidden="true">+</b>
          <span>Poesía</span>
          <b aria-hidden="true">+</b>
          <span>Música</span>
        </div>
      </div>

      {/* LA CASA */}
      <section className={`dia grano ${s.casa}`}>
        <div className={`wrap ${s.casaIn}`}>
          <Revela className={s.casaFoto}>
            <Arco
              src={import.meta.env.BASE_URL + 'images/puerta-vitral.jpg'}
              alt="La puerta de vitral con círculos de vidrio bajo un arco de ladrillo, piso de mosaico de mármol"
              ratio="3 / 4"
              pie="La puerta de vitral, la primera que cruzas."
            />
          </Revela>
          <div className={s.casaTexto}>
            <Revela as="p" className="ficha">La casa</Revela>
            <Revela as="h2" className={s.h2} delay={0.05}>
              Una casa de ladrillo que parece escrita por alguien.
            </Revela>
            <Revela delay={0.1}>
              <p>
                Arcos, vitrales verdes, piso de mosaico y focos colgados de una cuerda con nudo. En las paredes,
                los retratos de los que ya no están pero siguen viniendo: Bukowski, Sabines, Pizarnik, Cortázar.
              </p>
              <p>
                Mauricio atiende la barra con su boina de siempre. Si no sabes qué pedir, pregúntale; casi siempre tiene un poema
                que va con tu café.
              </p>
            </Revela>
            <Tecleo
              className={s.versoTecleado}
              texto="Si un poema no ha destrozado tu alma, no has experimentado la poesía."
            />
            <p className={s.firma}>— escrito a mano en una de nuestras tazas, E. A. Poe</p>
            <Link className="enlace" to="/la-casa">Conoce la casa</Link>
          </div>
        </div>
      </section>

      {/* BEBIDAS DE AUTOR */}
      <section className={`noche ${s.autor}`}>
        <div className={`wrap ${s.autorIn}`}>
          <div className={s.autorCab}>
            <Revela as="p" className={`ficha ${s.amarillo}`}>Bebidas de autor</Revela>
            <Revela as="h2" className={s.h2} delay={0.05}>
              Cada poeta, <em>su trago.</em>
            </Revela>
            <Revela as="p" delay={0.1} className={s.autorLede}>
              Pides por el nombre del poeta y llega a la mesa lo que más se le parece. La receta está en una hoja
              metida en la máquina de escribir; aquí te la pasamos en limpio.
            </Revela>
            <Link to="/carta#autor" className="btn">Toda la carta</Link>
          </div>

          <Revela className={s.hoja} y={60}>
            <ol className={s.hojaLista}>
              {autor.items.map((b) => {
                const precio = Object.values(b.precios)
                  .map((p) => p.g)
                  .filter(Boolean)
                const desde = precio.length ? `$${Math.min(...precio)}` : '—'
                return (
                  <li key={b.nombre}>
                    <span className={s.poeta}>{b.nombre}</span>
                    <span className={s.receta}>{b.receta}</span>
                    <span className={s.desde}>{desde}</span>
                  </li>
                )
              })}
            </ol>
            <div className={s.rodillo} aria-hidden="true" />
          </Revela>
        </div>
      </section>

      {/* LA TAZA DEL DÍA */}
      <section className={s.tazaSec}>
        <div className={`wrap ${s.tazaIn}`}>
          <div className={s.tazaTexto}>
            <Revela as="p" className={`ficha ${s.amarillo}`}>La taza del día</Revela>
            <Revela as="h2" className={s.h2} delay={0.05}>
              Nuestras tazas no traen logotipo. Traen un verso.
            </Revela>
            <Revela as="p" delay={0.1}>
              Escritos a mano, uno por taza: Neruda, Poe y los que se vayan sumando. Te toca el que te toca;
              hay quien regresa nomás para ver cuál le sale.
            </Revela>
          </div>
          <Revela delay={0.1}>
            <TazaDelDia />
          </Revela>
        </div>
      </section>

      {/* PRÓXIMA TERTULIA */}
      <section className={`dia grano ${s.tertulia}`}>
        <div className={`wrap ${s.tertuliaIn}`}>
          <Revela className={s.tertuliaFoto}>
            <Arco
              src={import.meta.env.BASE_URL + 'images/taller-jengibre.jpg'}
              alt="Grupo sonriente en la mesa larga del café, cada quien con su casita de jengibre decorada"
              ratio="5 / 4"
              pos="50% 30%"
              vitral={false}
              pie="Taller de casitas de jengibre: la mesa larga, llena."
            />
          </Revela>
          <Revela className={s.ficha} y={40}>
            <p className={s.fichaTipo}>Próxima tertulia · {evento.tipo}</p>
            <h2 className={s.fichaTit}>{evento.titulo}</h2>
            <dl className={s.fichaDatos}>
              <div><dt>Cuándo</dt><dd>{evento.fecha}, {evento.hora}</dd></div>
              <div><dt>Entrada</dt><dd>{evento.costo}</dd></div>
            </dl>
            <p>{evento.texto}</p>
            <div className={s.acciones}>
              <Link to="/tertulias#apartar" className="btn">Quiero leer</Link>
              <Link to="/tertulias" className="enlace">Ver todas</Link>
            </div>
          </Revela>
        </div>
      </section>

      {/* VISÍTANOS */}
      <section className={`noche ${s.visita}`}>
        <div className={`wrap ${s.visitaIn}`}>
          <div>
            <Revela as="p" className={`ficha ${s.amarillo}`}>Cómo llegar</Revela>
            <Revela as="h2" className={s.h2} delay={0.05}>
              Busca el edificio de ladrillo con el letrero de <em>“Cafetería abierto”.</em>
            </Revela>
            <Revela as="address" delay={0.1} className={s.dir}>
              {info.direccion}, col. {info.colonia}
              <br />
              {info.ciudad}
            </Revela>
            <Revela as="p" delay={0.12} className={s.resena}>
              <span className={s.estrellas} aria-hidden="true">★★★★★</span> {info.rating} en Google · {info.resenas} reseñas
            </Revela>
            <div className={s.acciones}>
              <Link to="/visitanos" className="btn">Horario y mapa</Link>
              <a href={info.instagram} className="btn btn--papel" target="_blank" rel="noreferrer">Instagram</a>
            </div>
          </div>
          <Revela className={s.visitaFoto}>
            <Arco
              src={import.meta.env.BASE_URL + 'images/fachada.jpg'}
              alt="Fachada de ladrillo con arcos y ventanas de herrería sobre Vasco de Quiroga, con el letrero de Cafetería abierto"
              ratio="1 / 1"
              pos="60% 50%"
            />
          </Revela>
        </div>
      </section>
    </Pagina>
  )
}

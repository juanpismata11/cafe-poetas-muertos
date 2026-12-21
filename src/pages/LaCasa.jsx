import { Link } from 'react-router-dom'
import Pagina from '../components/Pagina.jsx'
import Arco from '../components/Arco.jsx'
import Revela from '../components/Revela.jsx'
import Tecleo from '../components/Tecleo.jsx'
import { info } from '../data/info.js'
import s from './LaCasa.module.css'

const nichos = [
  { src: import.meta.env.BASE_URL + 'images/salon-vitrales.jpg', alt: 'El salón: mesas de madera, ventanas de vitral verde y retratos de poetas en blanco y negro', pie: 'El salón, a media tarde.', pos: '50% 50%' },
  { src: import.meta.env.BASE_URL + 'images/taza-poe.jpg', alt: 'Taza con un verso de Poe junto a un pan, frente a un vitral con el retrato de un poeta', pie: 'Poe en la taza, un poeta en el vitral.', pos: '50% 40%' },
  { src: import.meta.env.BASE_URL + 'images/malteadas-bukowski.jpg', alt: 'Bukowski riendo en un nicho de ladrillo, sobre el sillón verde capitonado', pie: 'Bukowski, el que más se ríe.', pos: '20% 25%' },
]

const vitrina = [
  { src: import.meta.env.BASE_URL + 'images/vitrina-pan.jpg', alt: 'Vitrina de la barra llena de conchas, cuernitos y pan dulce', pie: 'La vitrina de pan dulce' },
  { src: import.meta.env.BASE_URL + 'images/rol-muffin.jpg', alt: 'Rol de canela y muffin en platos de peltre gris junto a dos lattes fríos', pie: 'Rol de canela y muffin' },
  { src: import.meta.env.BASE_URL + 'images/bagel.jpg', alt: 'Bagel brillante relleno de jamón y lechuga rizada', pie: 'El bagel' },
  { src: import.meta.env.BASE_URL + 'images/croissant.jpg', alt: 'Cuernito relleno de jamón, lechuga y jitomate frente a la cafetera', pie: 'Cuernito de jamón' },
]

export default function LaCasa() {
  return (
    <Pagina titulo="La casa">
      <header className={`noche ${s.cab}`}>
        <div className={`wrap ${s.cabIn}`}>
          <div>
            <p className="ficha" style={{ color: 'var(--carpe)' }}>La casa</p>
            <h1 className={s.h1}>
              ¡Oh capitán, <em>mi capitán!</em>
            </h1>
            <p className={s.lede}>
              El nombre lo dice todo. Como en la película, aquí hay una sociedad secreta que se junta a leer en voz
              alta; nomás que no es secreta, tiene barra de café y abre de martes a sábado. En el sello de la casa
              está escrito lo único que hay que saber: <b>Carpe diem</b>.
            </p>
          </div>
          <Revela className={s.cabFoto}>
            <Arco
              src={import.meta.env.BASE_URL + 'images/barra.jpg'}
              alt="La barra de lámina acanalada con focos, repisas de madera, botellas, libros y la vitrina de pan"
              ratio="1 / 1"
              pos="50% 40%"
              eager
            />
          </Revela>
        </div>
      </header>

      <section className={`dia grano ${s.mau}`}>
        <div className={`wrap ${s.mauIn}`}>
          <Revela className={s.mauFoto}>
            <Arco
              src={import.meta.env.BASE_URL + 'images/mauricio-barra.jpg'}
              alt="Mauricio Díaz de León, con boina y camisa a cuadros, trabajando en la barra"
              ratio="3 / 4"
              pos="50% 55%"
              vitral={false}
            />
          </Revela>
          <div className={s.mauTexto}>
            <Revela as="p" className="ficha">Detrás de la barra</Revela>
            <Revela as="h2" className={s.h2}>Mauricio, el de la boina.</Revela>
            <Revela>
              <p>
                Mauricio Díaz de León es el dueño de la casa, y muchas tardes lo vas a encontrar detrás de la barra,
                bajo los tres focos: sirviendo, acomodando la vitrina, platicando con quien se deja.
              </p>
              <p>
                Si quieres saber por qué el Bukowski lleva Licor 43 o qué poeta va con tu café de olla, pregúntale.
                Para eso está la barra.
              </p>
            </Revela>
            <a className="enlace" href={info.instagramDueno} target="_blank" rel="noreferrer">Sigue a Mauricio en Instagram</a>
          </div>
        </div>
      </section>

      <section className={s.pared}>
        <div className="wrap">
          <div className={s.paredCab}>
            <p className="ficha" style={{ color: 'var(--carpe)' }}>Las paredes</p>
            <h2 className={s.h2}>Los que ya no están siguen viniendo.</h2>
            <p>
              Arcos de ladrillo aparente, ventanas de vitral verde con esquinas amarillas y, en cada nicho, un poeta en
              blanco y negro mirándote tomar café.
            </p>
          </div>
          <div className={s.nichos}>
            {nichos.map((n, i) => (
              <Revela key={n.src} delay={i * 0.1} className={s.nicho}>
                <Arco src={n.src} alt={n.alt} pie={n.pie} pos={n.pos} ratio="3 / 4" />
              </Revela>
            ))}
          </div>
        </div>
      </section>

      <section className={`dia grano ${s.tazas}`}>
        <div className={`wrap ${s.tazasIn}`}>
          <div className={s.tazasTexto}>
            <Revela as="p" className="ficha">Las tazas</Revela>
            <Revela as="h2" className={s.h2}>Ningún logotipo. Un verso.</Revela>
            <Revela as="p">
              Cada taza blanca lleva un verso escrito a mano. La gente les toma foto antes que al café. No es raro:
              es lo primero que lees en la tarde.
            </Revela>
            <Tecleo className={s.verso} texto="Si nada nos salva de la muerte, al menos que el amor nos salve de la vida." />
            <p className={s.firma}>— P. Neruda, en una taza de la casa</p>
          </div>
          <Revela className={s.tazaFoto}>
            <img
              src={import.meta.env.BASE_URL + 'images/taza-neruda.jpg'}
              alt="Taza blanca con el verso de Neruda escrito a mano, sobre una mesa de madera"
              loading="lazy"
            />
          </Revela>
        </div>
      </section>

      <section className={`noche ${s.vitrina}`}>
        <div className="wrap">
          <div className={s.vitrinaCab}>
            <p className="ficha" style={{ color: 'var(--carpe)' }}>La vitrina</p>
            <h2 className={s.h2}>Para acompañar el verso.</h2>
          </div>
          <ul className={s.tira}>
            {vitrina.map((v, i) => (
              <Revela as="li" key={v.src} delay={i * 0.08}>
                <figure>
                  <img src={v.src} alt={v.alt} loading="lazy" />
                  <figcaption>{v.pie}</figcaption>
                </figure>
              </Revela>
            ))}
          </ul>
        </div>
      </section>

      <section className={`dia grano ${s.dicen}`}>
        <div className={`wrap ${s.dicenIn}`}>
          <blockquote className={s.cita}>
            <p>¡Chingón! Llegamos…</p>
            <footer>— un cliente, en sus historias de Instagram</footer>
          </blockquote>
          <div className={s.dicenDatos}>
            <p className={s.numero}>{info.rating}</p>
            <p>en Google, con {info.resenas} reseñas. Lo que más repiten: el lugar, las tazas y que te dan ganas de quedarte.</p>
            <div className={s.acciones}>
              <Link to="/carta" className="btn">Ver la carta</Link>
              <Link to="/visitanos" className="enlace">Cómo llegar</Link>
            </div>
          </div>
        </div>
      </section>
    </Pagina>
  )
}

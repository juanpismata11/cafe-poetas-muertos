import { Link } from 'react-router-dom'
import Pagina from '../components/Pagina.jsx'
import Arco from '../components/Arco.jsx'
import Revela from '../components/Revela.jsx'
import { info, horario, fmtHora, estadoAhora } from '../data/info.js'
import s from './Visitanos.module.css'
import MapEmbed from '../components/MapEmbed.jsx'

export default function Visitanos() {
  const hoy = new Date().getDay()
  const estado = estadoAhora()

  return (
    <Pagina titulo="Visítanos">
      <header className={`noche ${s.cab}`}>
        <div className={`wrap ${s.cabIn}`}>
          <div>
            <p className="ficha" style={{ color: 'var(--carpe)' }}>Visítanos</p>
            <h1 className={s.h1}>
              Vasco de Quiroga <em>318.</em>
            </h1>
            <address className={s.dir}>
              {info.direccion}, col. {info.colonia}
              <br />
              C.P. {info.cp}, {info.ciudad}
            </address>
            <p className={s.estado} data-abierto={estado.abierto}>
              <span aria-hidden="true" />
              {estado.texto}
            </p>
            <div className={s.acciones}>
              <a className="btn" href={info.mapsUrl} target="_blank" rel="noreferrer">Abrir en Google Maps</a>
              <a className="btn btn--papel" href={`https://wa.me/${info.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp</a>
            </div>
          </div>
          <Revela className={s.cabFoto}>
            <Arco
              src={import.meta.env.BASE_URL + 'images/fachada.jpg'}
              alt="El edificio de ladrillo del café visto desde la banqueta, con palmeras y el letrero de Cafetería abierto en la reja verde"
              ratio="4 / 5"
              pos="62% 50%"
              eager
            />
          </Revela>
        </div>
      </header>

      <section className={`dia grano ${s.info}`}>
        <div className={`wrap ${s.infoIn}`}>
          <div className={s.horario}>
            <h2 className={s.h2}>Horario</h2>
            <table className={s.tabla}>
              <caption className="visually-hidden">Horario de apertura por día</caption>
              <tbody>
                {horario.map((d) => (
                  <tr key={d.dia} className={d.idx === hoy ? s.hoy : undefined} aria-current={d.idx === hoy ? 'date' : undefined}>
                    <th scope="row">{d.dia}{d.idx === hoy && <small> hoy</small>}</th>
                    <td>{d.abre ? `${fmtHora(d.abre)} – ${fmtHora(d.cierra)}` : d.nota}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className={s.nota}>Los sábados abrimos desde mediodía y la tertulia arranca en la noche.</p>
          </div>

          <div className={s.llegar}>
            <h2 className={s.h2}>Cómo reconocerlo</h2>
            <ol className={s.pasos}>
              <li>Sobre el bulevar Vasco de Quiroga, en Las Fuentes, busca un edificio de ladrillo rojo con torreones redondos y ventanas de herrería.</li>
              <li>En la reja verde cuelga una manta blanca: <b>“Cafetería abierto”</b>, con nuestro sello.</li>
              <li>Pasa bajo el arco y cruza la puerta de vitral con círculos. Ya llegaste.</li>
            </ol>
            <ul className={s.datos}>
              <li><b>Servicio</b> {info.servicios.join(' · ')}</li>
              <li><b>A domicilio</b> Por ahora no; ven por tu café.</li>
              <li><b>Gasto</b> {info.ticket}</li>
            </ul>
          </div>
        </div>
      </section>

      <section className={s.mapa} aria-label="Mapa">
        <MapEmbed
          title="Mapa de El Café de los Poetas Muertos en Google Maps"
          src={info.mapsEmbed}
          label={`${info.direccion}, ${info.colonia}, ${info.ciudad}`}
          link={info.mapsUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </section>

      <section className={`noche ${s.redes}`}>
        <div className={`wrap ${s.redesIn}`}>
          <p className={s.redesVerso}>¿Nos perdiste de vista? Aquí seguimos, subiendo versos.</p>
          <div className={s.acciones}>
            <a className="btn" href={info.instagram} target="_blank" rel="noreferrer">{info.instagramHandle}</a>
            <Link className="btn btn--papel" to="/tertulias#apartar">Aparta tu lugar</Link>
          </div>
        </div>
      </section>
    </Pagina>
  )
}

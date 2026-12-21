import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Pagina from '../components/Pagina.jsx'
import Revela from '../components/Revela.jsx'
import Sello from '../components/Sello.jsx'
import Tecleo from '../components/Tecleo.jsx'
import { proximos, pasados } from '../data/tertulias.js'
import s from './Tertulias.module.css'

const vacio = { nombre: '', tel: '', evento: proximos[0].id, personas: '2', modo: 'escucho', lectura: '', notas: '' }

function validar(f) {
  const e = {}
  if (f.nombre.trim().length < 2) e.nombre = '¿A nombre de quién apartamos? Escribe tu nombre.'
  const digitos = f.tel.replace(/\D/g, '')
  if (digitos.length !== 10) e.tel = 'Necesitamos tu WhatsApp a 10 dígitos para confirmarte.'
  const n = Number(f.personas)
  if (!n || n < 1 || n > 12) e.personas = 'Entre 1 y 12 personas. Si son más, mejor escríbenos.'
  if (f.modo === 'leo' && f.evento !== 'mesa' && f.lectura.trim().length < 2)
    e.lectura = 'Cuéntanos qué vas a leer, aunque sea el título o el autor.'
  return e
}

export default function Tertulias() {
  const [f, setF] = useState(vacio)
  const [err, setErr] = useState({})
  const [enviado, setEnviado] = useState(null)

  const set = (k) => (ev) => {
    setF((v) => ({ ...v, [k]: ev.target.value }))
    if (err[k]) setErr((x) => ({ ...x, [k]: undefined }))
  }

  const enviar = (ev) => {
    ev.preventDefault()
    const e = validar(f)
    setErr(e)
    const primero = Object.keys(e)[0]
    if (primero) {
      document.getElementById(`f-${primero}`)?.focus()
      return
    }
    setEnviado({ ...f })
  }

  const elegido = proximos.find((p) => p.id === (enviado?.evento ?? f.evento))
  const puedeLeer = f.evento !== 'mesa' && proximos.find((p) => p.id === f.evento)?.lectura

  return (
    <Pagina titulo="Tertulias">
      <header className={`noche ${s.cab}`}>
        <div className="wrap">
          <p className="ficha" style={{ color: 'var(--carpe)' }}>Tertulias, talleres y música</p>
          <h1 className={s.h1}>
            Aquí se lee <em>de pie.</em>
          </h1>
          <div className={s.cabCols}>
            <p className={s.lede}>
              Los sábados alguien se levanta, saca un papel doblado del bolsillo y lee. A veces es Pizarnik, a veces
              es algo que escribió en el camión. Nadie aplaude por compromiso; aquí se aplaude porque sí.
            </p>
            <figure className={s.foto}>
              <img
                src={import.meta.env.BASE_URL + 'images/poesia-voz-alta.jpg'}
                alt="Noche de Poesía en voz alta: el salón lleno de gente frente a los retratos de poetas"
                loading="eager"
              />
              <figcaption>Poesía en voz alta · sábado 14 de noviembre</figcaption>
            </figure>
          </div>
        </div>
      </header>

      <section className={`dia grano ${s.agenda}`} aria-labelledby="t-agenda">
        <div className={`wrap ${s.agendaIn}`}>
          <h2 id="t-agenda" className={s.h2}>Lo que viene</h2>
          <ol className={s.eventos}>
            {proximos.map((e, i) => (
              <Revela as="li" key={e.id} delay={i * 0.08} className={s.evento}>
                <div className={s.eventoFecha}>
                  <span>{e.fecha.split(' ')[0]}</span>
                  <b>{e.fecha.split(' ')[1]}</b>
                  <span>{e.fecha.split(' ').slice(3).join(' ').slice(0, 3)}</span>
                </div>
                <div className={s.eventoCuerpo}>
                  <p className={s.eventoTipo}>{e.tipo} · {e.hora}</p>
                  <h3>{e.titulo}</h3>
                  <p>{e.texto}</p>
                  <p className={s.eventoMeta}>{e.cupo} — {e.costo}</p>
                </div>
                <a
                  href="#apartar"
                  className={`btn btn--papel ${s.eventoBtn}`}
                  onClick={() => {
                    setF((v) => ({ ...v, evento: e.id, modo: e.lectura ? v.modo : 'escucho' }))
                    setEnviado(null)
                  }}
                >
                  {e.lectura ? 'Apuntarme' : 'Apartar'}
                </a>
              </Revela>
            ))}
          </ol>

          <div className={s.pasados}>
            <h2 className={s.h3}>Ya pasó por aquí</h2>
            <div className={s.pasadosGrid}>
              {pasados.map((p) => (
                <figure key={p.titulo} className={s.pasado}>
                  <img src={p.img} alt={`${p.titulo}: ${p.texto}`} loading="lazy" />
                  <figcaption>
                    <b>{p.titulo}</b> · {p.fecha}
                    <br />
                    {p.texto}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="apartar" className={`noche ${s.apartar}`} aria-labelledby="t-apartar">
        <div className={`wrap ${s.apartarIn}`}>
          <div className={s.apartarTexto}>
            <p className="ficha" style={{ color: 'var(--carpe)' }}>Aparta tu lugar</p>
            <h2 id="t-apartar" className={s.h2}>¿Vienes a leer o a escuchar?</h2>
            <p>
              Las dos cosas valen lo mismo. Déjanos tus datos y te confirmamos por WhatsApp. Si solo quieres una mesa
              cualquier tarde, también se aparta aquí.
            </p>
            <p className={s.mano}>Carpe diem: el sábado se llena.</p>
          </div>

          <div className={s.maquina}>
            <AnimatePresence mode="wait">
              {!enviado ? (
                <motion.form
                  key="form"
                  className={s.form}
                  onSubmit={enviar}
                  noValidate
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -60 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className={s.campo}>
                    <label htmlFor="f-nombre">Tu nombre</label>
                    <input id="f-nombre" autoComplete="name" value={f.nombre} onChange={set('nombre')}
                      aria-invalid={!!err.nombre} aria-describedby={err.nombre ? 'e-nombre' : undefined} />
                    {err.nombre && <p id="e-nombre" className={s.error}>{err.nombre}</p>}
                  </div>

                  <div className={s.campo}>
                    <label htmlFor="f-tel">WhatsApp</label>
                    <input id="f-tel" type="tel" inputMode="tel" autoComplete="tel" placeholder="477 123 4567"
                      value={f.tel} onChange={set('tel')}
                      aria-invalid={!!err.tel} aria-describedby={err.tel ? 'e-tel' : undefined} />
                    {err.tel && <p id="e-tel" className={s.error}>{err.tel}</p>}
                  </div>

                  <div className={s.doble}>
                    <div className={s.campo}>
                      <label htmlFor="f-evento">¿Para qué?</label>
                      <select id="f-evento" value={f.evento} onChange={set('evento')}>
                        {proximos.map((p) => (
                          <option key={p.id} value={p.id}>{p.fecha.split(' ').slice(0, 2).join(' ')} · {p.tipo}</option>
                        ))}
                        <option value="mesa">Solo una mesa, otro día</option>
                      </select>
                    </div>
                    <div className={s.campo}>
                      <label htmlFor="f-personas">Personas</label>
                      <input id="f-personas" type="number" min="1" max="12" inputMode="numeric"
                        value={f.personas} onChange={set('personas')}
                        aria-invalid={!!err.personas} aria-describedby={err.personas ? 'e-personas' : undefined} />
                      {err.personas && <p id="e-personas" className={s.error}>{err.personas}</p>}
                    </div>
                  </div>

                  {puedeLeer && (
                    <fieldset className={s.modo}>
                      <legend>Esa noche…</legend>
                      <label className={f.modo === 'leo' ? s.modoOn : undefined}>
                        <input type="radio" name="modo" value="leo" checked={f.modo === 'leo'} onChange={set('modo')} />
                        <span>Me levanto a leer</span>
                      </label>
                      <label className={f.modo === 'escucho' ? s.modoOn : undefined}>
                        <input type="radio" name="modo" value="escucho" checked={f.modo === 'escucho'} onChange={set('modo')} />
                        <span>Vengo a escuchar</span>
                      </label>
                    </fieldset>
                  )}

                  {puedeLeer && f.modo === 'leo' && (
                    <div className={s.campo}>
                      <label htmlFor="f-lectura">¿Qué vas a leer?</label>
                      <input id="f-lectura" placeholder="Ej. “Los amorosos”, de Sabines — o algo tuyo"
                        value={f.lectura} onChange={set('lectura')}
                        aria-invalid={!!err.lectura} aria-describedby={err.lectura ? 'e-lectura' : undefined} />
                      {err.lectura && <p id="e-lectura" className={s.error}>{err.lectura}</p>}
                    </div>
                  )}

                  <div className={s.campo}>
                    <label htmlFor="f-notas">Algo más <span>(opcional)</span></label>
                    <textarea id="f-notas" rows="3" value={f.notas} onChange={set('notas')}
                      placeholder="Cumpleaños, una mesa cerca del vitral, lo que sea." />
                  </div>

                  <button type="submit" className={`btn ${s.enviar}`}>Apartar mi lugar</button>
                  <p className={s.aviso}>Es una solicitud: te confirmamos por WhatsApp antes de la tertulia.</p>
                </motion.form>
              ) : (
                <motion.div
                  key="hoja"
                  className={s.hoja}
                  initial={{ opacity: 0, y: 120 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: [0.22, 0.8, 0.24, 1] }}
                  role="status"
                >
                  <p className={s.hojaFecha}>León, Gto. — {new Date().toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                  <Tecleo as="h3" className={s.hojaTit} texto={`Queda escrito, ${enviado.nombre.trim().split(' ')[0]}.`} velocidad={45} />
                  <p>
                    {enviado.evento === 'mesa'
                      ? `Recibimos tu solicitud de mesa para ${enviado.personas} ${enviado.personas === '1' ? 'persona' : 'personas'}.`
                      : `${elegido.titulo} — ${elegido.fecha}, ${elegido.hora}. Lugar para ${enviado.personas} ${enviado.personas === '1' ? 'persona' : 'personas'}.`}
                  </p>
                  {enviado.modo === 'leo' && enviado.evento !== 'mesa' && (
                    <p>
                      Te anotamos en la lista de lectores con <i>{enviado.lectura}</i>. Llega quince minutos antes para
                      agarrar turno.
                    </p>
                  )}
                  <p>Te escribimos al {enviado.tel} para confirmar. Mientras, ve escogiendo tu Pizarnik.</p>
                  <div className={s.sello}>
                    <Sello size={110} tinta="var(--caliente)" />
                  </div>
                  <button className="enlace" onClick={() => { setEnviado(null); setF(vacio) }}>
                    Apartar otro lugar
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </Pagina>
  )
}

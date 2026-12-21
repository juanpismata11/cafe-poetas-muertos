// Datos del negocio.
// CONFIRMADO: dirección, calificación y servicios (ficha de Google Maps, dic 2026);
// horario de martes a sábado (póster de horario publicado en su Instagram).

export const info = {
  nombre: 'El Café de los Poetas Muertos',
  lema: 'Café + Poesía + Música',
  direccion: 'Blvr. Vasco de Quiroga 318',
  colonia: 'Las Fuentes',
  cp: '37270',
  ciudad: 'León de los Aldama, Gto.',
  rating: '4.8',
  resenas: 163,
  ticket: '$100–200 por persona',
  servicios: ['Consumo en el lugar', 'Para llevar'],
  instagram: 'https://www.instagram.com/elcafedelospoetasmuertos/',
  instagramHandle: '@elcafedelospoetasmuertos',
  instagramDueno: 'https://www.instagram.com/mauriciodiazdeleon/',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=El+caf%C3%A9+de+los+poetas+muertos+Vasco+de+Quiroga+318+Le%C3%B3n',
  mapsEmbed:
    'https://www.google.com/maps?q=Blvr.+Vasco+de+Quiroga+318,+Las+Fuentes,+37270+Le%C3%B3n,+Gto.&output=embed',

  // EJEMPLO — confirmar con el negocio (número de WhatsApp no publicado en el material revisado)
  whatsapp: '524770000000',
  whatsappVisible: '477 000 0000',
}

// Día 0 = domingo (como Date.getDay()).
export const horario = [
  { dia: 'Lunes', idx: 1, abre: null, cierra: null, nota: 'Descanso' }, // EJEMPLO — confirmar con el negocio
  { dia: 'Martes', idx: 2, abre: '15:00', cierra: '22:30' },
  { dia: 'Miércoles', idx: 3, abre: '15:00', cierra: '22:30' },
  { dia: 'Jueves', idx: 4, abre: '15:00', cierra: '22:30' },
  { dia: 'Viernes', idx: 5, abre: '15:00', cierra: '22:30' },
  { dia: 'Sábado', idx: 6, abre: '12:00', cierra: '23:00' },
  { dia: 'Domingo', idx: 0, abre: null, cierra: null, nota: 'Descanso' }, // EJEMPLO — confirmar con el negocio
]

export function fmtHora(h) {
  if (!h) return ''
  const [hh, mm] = h.split(':').map(Number)
  const suf = hh >= 12 ? 'pm' : 'am'
  const h12 = hh % 12 === 0 ? 12 : hh % 12
  return `${h12}:${String(mm).padStart(2, '0')} ${suf}`
}

export function estadoAhora(now = new Date()) {
  const hoy = horario.find((d) => d.idx === now.getDay())
  if (!hoy || !hoy.abre) return { abierto: false, texto: 'Hoy descansamos' }
  const mins = now.getHours() * 60 + now.getMinutes()
  const toM = (h) => {
    const [a, b] = h.split(':').map(Number)
    return a * 60 + b
  }
  if (mins < toM(hoy.abre)) return { abierto: false, texto: `Hoy abrimos a las ${fmtHora(hoy.abre)}` }
  if (mins >= toM(hoy.cierra)) return { abierto: false, texto: 'Ya cerramos por hoy' }
  return { abierto: true, texto: `Abierto · cerramos a las ${fmtHora(hoy.cierra)}` }
}

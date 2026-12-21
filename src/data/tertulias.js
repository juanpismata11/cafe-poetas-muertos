// Tertulias y talleres.
// "pasados" son eventos reales vistos en su Instagram.
// "proximos" son EJEMPLO — confirmar con el negocio (fechas, horas, cupo y costo).

export const proximos = [
  // EJEMPLO — confirmar con el negocio
  {
    id: 'voz-alta-dic',
    tipo: 'Poesía en voz alta',
    titulo: 'Poesía en voz alta: lo que nos dejó el año',
    fecha: 'Sábado 19 de diciembre',
    hora: '8:00 pm',
    texto:
      'Micrófono abierto. Trae el poema que te sostuvo este año —tuyo o de alguien más— y léelo de pie. Si no te animas, escuchar también cuenta.',
    cupo: 'Lectores: 15 turnos de 5 min',
    costo: 'Entrada libre con consumo',
    lectura: true,
  },
  // EJEMPLO — confirmar con el negocio
  {
    id: 'jengibre',
    tipo: 'Taller',
    titulo: 'Casitas de jengibre, otra ronda',
    fecha: 'Martes 22 de diciembre',
    hora: '6:00 pm',
    texto:
      'Volvemos con el taller que llenó la mesa larga. Galleta, betún, dulces y una taza de café de olla mientras decoras.',
    cupo: '12 lugares',
    costo: '$350 por persona, incluye materiales y bebida',
    lectura: false,
  },
  // EJEMPLO — confirmar con el negocio
  {
    id: 'musica-ene',
    tipo: 'Música',
    titulo: 'Boleros y trova para empezar enero',
    fecha: 'Sábado 9 de enero',
    hora: '8:30 pm',
    texto: 'Guitarra, voz y las canciones que también son poemas. Café + música + poesía, en ese orden o en otro.',
    cupo: 'Mesas limitadas',
    costo: 'Cooperación voluntaria',
    lectura: false,
  },
]

export const pasados = [
  {
    titulo: 'Poesía en voz alta',
    fecha: 'Sábado 14 de noviembre · 8 pm',
    texto: 'Sala llena, sillas prestadas y gente parada en la puerta de vitral.',
    img: import.meta.env.BASE_URL + 'images/poesia-voz-alta.jpg',
  },
  {
    titulo: 'Taller de casitas de jengibre',
    fecha: 'Diciembre',
    texto: 'Doce casitas, una mesa larga, nochebuenas y tazas con versos.',
    img: import.meta.env.BASE_URL + 'images/taller-jengibre.jpg',
  },
]

// La carta. Precios transcritos de la foto de su carta publicada en Google Maps (abr 2026).
// Cada precio es { m, g } por temperatura: caliente / frio / frappe. null = no se sirve así.
// Las descripciones de los cafés clásicos son nuestras (no vienen en la carta) — revisar con el negocio.

const p = (m, g) => ({ m, g })

export const temperaturas = [
  { id: 'caliente', label: 'Caliente' },
  { id: 'frio', label: 'Frío' },
  { id: 'frappe', label: 'Frappé' },
]

export const categorias = [
  {
    id: 'cafe',
    titulo: 'Café',
    nota: 'Tamaño M o G. Cambia a leche de coco, almendra o avena por $10.',
    items: [
      { nombre: 'Espresso', precios: { caliente: p(null, 50), frio: p(null, 55), frappe: p(null, 60) } },
      { nombre: 'Americano', precios: { caliente: p(45, 55), frio: p(50, 60), frappe: p(60, 70) } },
      { nombre: 'Prensa francesa', precios: { caliente: p(null, 80) } },
      { nombre: 'Café de olla', desc: 'Con piloncillo y canela, como en casa de la abuela.', precios: { caliente: p(60, 70) } },
      { nombre: 'Espresso frappé coco', precios: { frappe: p(75, 85) } },
      { nombre: 'Affogato', desc: 'Espresso sobre helado.', precios: { frio: p(null, 100) } },
      { nombre: 'Espresso orange', precios: { frio: p(null, 85) } },
      { nombre: 'Espresso tonic', precios: { frio: p(null, 85) } },
      { nombre: 'Capuchino / Latte', precios: { caliente: p(70, 80), frio: p(75, 85), frappe: p(80, 90) } },
      { nombre: 'Moka oscuro', precios: { caliente: p(75, 85), frio: p(80, 90), frappe: p(85, 95) } },
      { nombre: 'Moka blanco', precios: { caliente: p(75, 85), frio: p(80, 90), frappe: p(85, 95) } },
    ],
  },
  {
    id: 'autor',
    titulo: 'Bebidas de autor',
    nota: 'Cada poeta, su trago. Las recetas, tal cual vienen en la hoja de la casa.',
    autor: true,
    items: [
      { nombre: 'Pizarnik', receta: 'Latte + Baileys', poeta: 'Alejandra Pizarnik · Argentina, 1936–1972', precios: { caliente: p(null, 100), frio: p(null, 110), frappe: p(null, 110) } },
      { nombre: 'Bukowski', receta: 'Licor 43 + espresso + hielos', poeta: 'Charles Bukowski · EE. UU., 1920–1994', precios: { frio: p(null, 115) } },
      { nombre: 'Cortázar', receta: 'Americano + leche espumosa', poeta: 'Julio Cortázar · Argentina, 1914–1984', precios: { caliente: p(60, 70) } },
      // EJEMPLO — confirmar con el negocio: Borges aparece en la hoja de recetas pero no en la carta con precio.
      { nombre: 'Borges', receta: 'Espresso + vodka + licor de café', poeta: 'Jorge Luis Borges · Argentina, 1899–1986', precios: {}, sinPrecio: 'Pregunta en barra' },
      { nombre: 'Alfonsina', receta: 'Licor de café + leche evaporada', poeta: 'Alfonsina Storni · Argentina, 1892–1938', precios: { frio: p(null, 90) } },
      { nombre: 'Sabines', receta: 'Chocolate caliente + Baileys', poeta: 'Jaime Sabines · México, 1926–1999', precios: { caliente: p(null, 90), frio: p(null, 100), frappe: p(null, 100) } },
      { nombre: 'Whitman', receta: 'Licor de café + americano', poeta: 'Walt Whitman · EE. UU., 1819–1892', precios: { frio: p(null, 85) } },
      { nombre: 'Galeano', receta: 'Whisky + café + chantilly', poeta: 'Eduardo Galeano · Uruguay, 1940–2015', precios: { frio: p(null, 90) } },
    ],
  },
  {
    id: 'otras',
    titulo: 'Sin café',
    nota: 'Para quien ya no puede con otro espresso a esta hora.',
    items: [
      { nombre: 'Chocolate oscuro', precios: { caliente: p(65, 75), frio: p(70, 80), frappe: p(75, 85) } },
      { nombre: 'Chocolate blanco', precios: { caliente: p(65, 75), frio: p(70, 80), frappe: p(75, 85) } },
      { nombre: 'Té chai', precios: { caliente: p(80, 90), frio: p(85, 95), frappe: p(90, 100) } },
      { nombre: 'Taro', precios: { caliente: p(80, 90), frio: p(85, 95), frappe: p(90, 100) } },
      { nombre: 'Matcha', precios: { caliente: p(80, 90), frio: p(85, 95), frappe: p(90, 100) } },
      { nombre: 'Té', precios: { caliente: p(45, 55), frio: p(null, 60), frappe: p(null, 70) } },
      { nombre: 'Malteada', precios: { frio: p(null, 85) } },
      { nombre: 'Smoothie', precios: { frappe: p(null, 85) } },
      { nombre: 'Granizado / Chamoyada', precios: { frappe: p(null, 80) } },
      { nombre: 'Soda italiana', precios: { frappe: p(null, 75) } },
      { nombre: 'Calpis', precios: { frappe: p(null, 75) } },
    ],
  },
  {
    id: 'alimentos',
    titulo: 'Alimentos',
    nota: 'El pan sale de la vitrina de la barra; pregunta qué quedó hoy.',
    sencillo: true,
    items: [
      { nombre: 'Pan dulce', precio: 30 },
      { nombre: 'Pastelería', precio: 65 },
      { nombre: 'Muffin de vainilla o chocolate', precio: 40 },
      { nombre: 'Rol de canela', precio: 35 },
      { nombre: 'Strudel de manzana', precio: 45 },
      // Descripciones según fotos de clientes — confirmar ingredientes con el negocio.
      { nombre: 'Sándwich, chapata o cuernito', desc: 'Jamón, lechuga y jitomate.', precio: 90 },
      { nombre: 'Bagel', desc: 'Jamón, lechuga rizada y aderezo.', precio: 100 },
    ],
  },
  {
    id: 'extras',
    titulo: 'Extras',
    sencillo: true,
    items: [
      { nombre: 'Leche de coco, almendra o avena', precio: 10 },
      { nombre: 'Vaso de leche', precio: 30 },
      { nombre: 'Cortado', precio: 10 },
      { nombre: 'Agua mineral', precio: 40 },
      { nombre: 'Saborizante', precio: 10 },
      // EJEMPLO — confirmar con el negocio: el precio del café molido no se alcanza a leer en la carta.
      { nombre: 'Café molido (1 kg)', desc: 'Para seguir leyendo en casa.', precio: null, sinPrecio: 'Pregunta en barra' },
    ],
  },
]

// Pulpas para smoothies, granizados y sodas (la lista visible en la carta; falta un sabor tapado en la foto).
export const pulpas = ['Mango', 'Limón', 'Tamarindo', 'Fresa', 'Coco', 'Piña', 'Durazno']

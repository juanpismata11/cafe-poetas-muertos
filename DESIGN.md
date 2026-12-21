# El Café de los Poetas Muertos — Sistema de diseño

**El alma:** una casa de ladrillo y vitrales en Las Fuentes donde los poetas muertos siguen en la mesa: cada bebida lleva el nombre de uno, cada taza trae un verso escrito a mano, Bukowski se ríe desde un arco de ladrillo y los sábados alguien se levanta a leer en voz alta. *Aquí los poetas están muertos; el café, no.* Carpe diem.

---

## Lo que encontré (investigación)

| Dato | Fuente | Estado |
|---|---|---|
| Blvr. Vasco de Quiroga 318, Las Fuentes, 37270 León, Gto. | Ficha de Google Maps | Confirmado |
| 4.8 ★ (163 reseñas), $100–200 por persona, consumo en el lugar y para llevar, **sin entrega a domicilio** | Google Maps | Confirmado (dic 2026) |
| Martes a viernes 3:00–10:30 pm · Sábado 12:00–11:00 pm | Póster de horario en IG | Confirmado. Domingo y lunes: **sin dato** |
| Carta completa con precios (Café, Alimentos, Extras, Pulpas), en tamaños M/G y columnas Caliente/Frío/Frappé | Foto de la carta (Google Maps, abr 2026) | Confirmado |
| Bebidas de autor: Pizarnik, Bukowski, Cortázar, Borges, Alfonsina, Sabines, Whitman, Galeano, con sus recetas | Hoja en máquina de escribir (Maps) | Confirmado. Borges sin precio en la carta |
| "Poesía en voz alta" (sábado 14 de noviembre, 8 pm) — sala llena | Post de IG | Confirmado como evento pasado |
| Taller navideño de casitas de jengibre | Post de IG | Confirmado como evento pasado |
| Tazas blancas con versos escritos a mano (Poe, Neruda) | Fotos de clientes | Confirmado |
| Retratos de poetas en arcos de ladrillo y vitrales verdes; Bukowski en un nicho; sillón capitonado verde | Fotos | Confirmado |
| Mauricio Díaz de León, dueño, detrás de la barra con boina | Historia de IG | Confirmado (por el cliente) |
| Teléfono / WhatsApp, eventos futuros, precio de Borges y café molido | — | **Sin dato → ejemplos marcados** |

Motivos recurrentes: amarillo y negro de póster ("CAFÉ + MÚSICA + POESÍA"), máquina de escribir, papel envejecido de diario (Pizarnik), relojes de bolsillo, ladrillo rojo aparente, arcos, vitrales verde con esquinas amarillas, focos colgando de cuerda con nudo, letra manuscrita en las tazas, "Carpe Diem" en el sello.

Voz: comparten diarios de Pizarnik, versos completos y crédito al autor; los clientes escriben "¡Chingón! Llegamos…". Es una voz literaria pero de barrio: melancólica sin solemnidad, con guiño.

---

## Los 4 pilares

### 1. Carpe Diem — *el póster de la noche*
El negro tinta y el amarillo del sello son la cara pública del café (sus pósters, su carta, su letrero). Se usan como un cartel de lectura: contraste duro, sin degradados.
- **Paleta** (muestreada de su carta, pósters y fotos):
  - `--tinta` #110E0B (negro cálido del fondo de la carta)
  - `--carpe` #FFD701 (amarillo exacto de la carta y el póster)
  - `--papel` #EFE9DD (hoja de diario de Pizarnik) · `--papel-2` #E4DCCB
  - `--caliente` #C43E35 · `--frio` #388BB7 (texto: #23668D) · `--frappe` #D7AB48 — las tres columnas de su carta, se respetan tal cual.
- Regla: amarillo solo sobre tinta o como bloque con texto tinta; nunca texto amarillo sobre papel.
- Regla: las secciones alternan **noche** (tinta) y **día** (papel); el sitio respira como el café, que abre de tarde y cierra de noche.

### 2. Máquina de escribir — *la carta es una página tecleada*
Su carta y la hoja de bebidas de autor están escritas a máquina. La tipografía cuenta esa historia.
- **Tipos:** `Literata` (títulos, peso 700–800: serif de libro, con cuerpo y poco contraste para que se lea bien en el teléfono; sustituye a Bodoni Moda tras la retroalimentación del cliente) · `Courier Prime` (carta, etiquetas, precios, botones — legible en el teléfono a diferencia de las "typewriter" de juguete) · `Spectral` (cuerpo y versos en itálica) · `Mansalva` (solo para versos "escritos a mano" en tazas; nunca más de una línea por sección).
- Carta: líneas de puntos guía entre platillo y precio, como en la original. Precios con `font-variant-numeric: tabular-nums`.
- Etiquetas en versalitas espaciadas con Courier, tipo "ficha de biblioteca".
- **Movimiento:** los versos se teclean letra por letra al entrar a pantalla, con cursor parpadeante. Las páginas entran como hoja que sube por el rodillo (desplazamiento vertical corto + opacidad).

### 3. Ladrillo y vitral — *la casa como marco*
El edificio de ladrillo con arcos y vitrales verdes es irrepetible en León. Las fotos no van en tarjetas: van en **arcos**.
- **Imágenes:** marco de arco de medio punto con borde verde vitral (#7FAE4F) y "piezas" amarillas en el arranque del arco, como sus ventanas. Fotos reales, cálidas, sin filtros fríos; leve viñeta.
- **Retícula:** 12 columnas, márgenes generosos, composición asimétrica (texto en 5 col., arco en 6, desfasado). En móvil, una columna con los arcos al 86% de ancho, alineados alternadamente a izquierda/derecha como nichos en una pared.
- **Textura:** grano de papel (SVG noise) sobre secciones de día; ladrillo solo como banda fina (`--ladrillo` #A8492A, `--ladrillo-osc` #7A2E17) — nunca un fondo de ladrillo fotográfico.
- Detalles de casa: `--botella` #1E4636 (el sillón capitonado), `--lamina` #23262B (la barra de lámina acanalada) para el pie de página con textura de acanalado.

### 4. Voz alta — *aquí se lee de pie*
La tertulia de los sábados es el corazón; el sitio invita a levantarse y leer.
- **Copy:** español mexicano, segunda persona, frases cortas, una cita por página con su autor (como hacen en sus posts). Humor seco: "Aquí los poetas están muertos. El café, no." Nada de "Bienvenidos a nuestro sitio web".
- **Interacción firma:** *La taza del día* — una taza dibujada a mano con un verso en letra manuscrita; "Sírveme otro" cambia el verso con vapor que sube.
- **Conversión:** "Aparta tu lugar" en la tertulia: eliges si **lees** o **escuchas**. El éxito es una hoja tecleada con tu nombre y un sello "Carpe Diem".
- **Movimiento:** contenido que aparece como lectura (de arriba a abajo, escalonado 80 ms), botones que se "hunden" como tecla. Todo se desactiva con `prefers-reduced-motion`.

---

## Páginas y por qué

1. **Inicio** — el póster: frase de alma, la casa en arcos, la taza del día, bebidas de autor como gancho, próxima tertulia, cómo llegar.
2. **La Carta** — su carta real, legible en el teléfono: filtro Caliente / Frío / Frappé con sus colores, saltos por categoría, las bebidas de autor con receta y poeta.
3. **Tertulias** (conversión) — eventos (poesía en voz alta, talleres, música) + formulario "Aparta tu lugar / Apúntate a leer".
4. **La Casa** — Mauricio, el edificio, los retratos, las tazas, la gente; por qué un café se llama así.
5. **Visítanos** — mapa, horario, cómo llegar por Vasco de Quiroga, WhatsApp, Instagram.

Detalle extra: la página 404 dice "¡Oh capitán, mi capitán! Esta página no existe." (guiño a *La sociedad de los poetas muertos*).

---

## Ajustes por retroalimentación (dic 2026)
- Títulos en **Literata** en lugar de Bodoni Moda (más legibles).
- La foto de la hoja de bebidas en *La carta* ya no se monta sobre la barra de filtros.
- Se quitó el botón fijo "Aparta tu lugar" en móvil.
- Mapa con alto fijo de 340 px en móvil, sin filtros.
- Marca de agua "PREVIEW" (`src/config.js` → `SHOW_PREVIEW`).

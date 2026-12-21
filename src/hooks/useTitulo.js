import { useEffect } from 'react'

export default function useTitulo(titulo) {
  useEffect(() => {
    document.title = titulo
      ? `${titulo} · El Café de los Poetas Muertos`
      : 'El Café de los Poetas Muertos · Café, poesía y música en León'
  }, [titulo])
}

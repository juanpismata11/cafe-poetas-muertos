import s from './Arco.module.css'

// Pilar 3: las fotos viven en arcos de ladrillo con borde de vitral, como sus ventanas.
export default function Arco({ src, alt, pos = 'center', ratio = '4 / 5', className = '', vitral = true, pie, eager = false }) {
  return (
    <figure className={`${s.figura} ${className}`}>
      <div className={`${s.arco} ${vitral ? s.vitral : s.ladrillo}`} style={{ aspectRatio: ratio }}>
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          style={{ objectPosition: pos }}
        />
      </div>
      {pie && <figcaption className={s.pie}>{pie}</figcaption>}
    </figure>
  )
}

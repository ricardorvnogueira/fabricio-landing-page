import { profile } from '../constants'

/**
 * Monograma "FC" em quadrado arredondado com gradiente azul.
 * Substitui a necessidade de uma foto no hero/nav/footer.
 */
const Monogram = ({ size = 44, className = '' }) => (
  <span
    className={`grid place-items-center rounded-2xl bg-gradient-to-br from-azure-500 to-ink text-white shadow-soft ${className}`}
    style={{ width: size, height: size }}
    aria-hidden="true"
  >
    <span
      className="font-display font-semibold leading-none tracking-tightest"
      style={{ fontSize: size * 0.42 }}
    >
      {profile.initials}
    </span>
  </span>
)

export default Monogram

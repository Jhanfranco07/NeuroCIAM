/** Marca: un rombo de tejido andino, el mismo motivo del mantel de la portada. */
export default function Logo() {
  return (
    <span className="logo">
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <rect width="40" height="40" rx="10" fill="#c8285e" />
        <path d="M20 5 35 20 20 35 5 20Z" fill="#f7ad1e" />
        <path d="M20 11.5 28.5 20 20 28.5 11.5 20Z" fill="#fff" />
        <path d="M20 16 24 20 20 24 16 20Z" fill="#0f6b5c" />
      </svg>
      NeuroCIAM
    </span>
  )
}

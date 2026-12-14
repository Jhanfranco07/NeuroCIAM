interface BarsProps {
  items: { label: string; note?: string; value: number }[]
  unit?: string
}

/** Barras horizontales de 0 a 100 en un solo color, con el valor escrito. */
export default function Bars({ items, unit = "de 100" }: BarsProps) {
  return (
    <ul className="bars">
      {items.map((item) => (
        <li key={item.label}>
          <span>
            {item.label}
            {item.note && <small>{item.note}</small>}
          </span>
          <span className="bar-track" aria-hidden="true">
            <i style={{ width: `${item.value}%` }} />
          </span>
          <b>
            {item.value}
            <span className="sr-only"> {unit}</span>
          </b>
        </li>
      ))}
    </ul>
  )
}

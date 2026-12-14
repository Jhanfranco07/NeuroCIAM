export interface Figure {
  label: string
  value: string | number
  note?: string
}

/** Cifras en una sola franja con divisiones, en lugar de una tarjeta por número. */
export default function Figures({ items }: { items: Figure[] }) {
  return (
    <dl className="figures">
      {items.map((item) => (
        <div key={item.label}>
          <dt>{item.label}</dt>
          <dd>{item.value}</dd>
          {item.note && <dd className="figure-note">{item.note}</dd>}
        </div>
      ))}
    </dl>
  )
}

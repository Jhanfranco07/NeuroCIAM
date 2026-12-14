import type { Person } from "@/data/demo"
import { image } from "@/lib/assets"

interface PortraitProps {
  person: Pick<Person, "name" | "portrait">
  size?: "small" | "medium" | "large"
}

/** Retrato decorativo: el nombre siempre aparece escrito al lado. */
export default function Portrait({ person, size = "small" }: PortraitProps) {
  if (person.portrait) {
    return <img className={`portrait portrait-${size}`} src={image(`per-${person.portrait}`)} alt="" width={440} height={440} />
  }
  const initials = person.name.split(" ").map((word) => word[0]).slice(0, 2).join("").toUpperCase()
  return <span className={`portrait portrait-${size}`} aria-hidden="true">{initials}</span>
}

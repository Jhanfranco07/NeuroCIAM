import { ALargeSmall, Bell, Contrast, Search } from "lucide-react"
import { useId, useState } from "react"

import { useDemo } from "@/app/DemoContext"
import { usePreferences } from "@/app/PreferencesContext"
import Logo from "@/components/ui/Logo"
import Portrait from "@/components/ui/Portrait"
import { navItems } from "@/lib/navigation"
import { matches } from "@/lib/text"
import type { NavigateHandler } from "@/types/navigation"

export default function TopNavbar({ title, onNavigate }: { title: string; onNavigate: NavigateHandler }) {
  const { people, openAlerts } = useDemo()
  const { largeText, highContrast, toggle } = usePreferences()
  const [query, setQuery] = useState("")
  const listId = useId()

  const term = query.trim()
  const foundPeople = term ? people.filter((person) => matches(person.name, term)).slice(0, 5) : []
  const foundPages = term ? navItems.filter((item) => matches(item.label, term)).slice(0, 3) : []
  const go: NavigateHandler = (page, detail) => {
    setQuery("")
    onNavigate(page, detail)
  }

  return (
    <header className="topbar">
      <button className="topbar-brand" onClick={() => onNavigate("landing")} aria-label="NeuroCIAM, ir a la portada"><Logo /></button>
      <p className="topbar-title" aria-hidden="true">{title}</p>

      <div
        className="search"
        role="search"
        onKeyDown={(event) => event.key === "Escape" && setQuery("")}
        onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setQuery("")}
      >
        <Search aria-hidden="true" />
        <input
          type="search"
          placeholder="Buscar persona o sección"
          aria-label="Buscar persona o sección"
          aria-controls={listId}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key !== "Enter") return
            if (foundPeople[0]) go("profile", foundPeople[0].id)
            else if (foundPages[0]) go(foundPages[0].id)
          }}
        />
        <div id={listId} className="search-results" hidden={!term} aria-live="polite">
          {foundPeople.map((person) => (
            <button key={person.id} onClick={() => go("profile", person.id)}>
              <Portrait person={person} />
              {person.name}
            </button>
          ))}
          {foundPages.map((item) => (
            <button key={item.id} onClick={() => go(item.id)}>
              <item.icon aria-hidden="true" />
              {item.label}
            </button>
          ))}
          {term && !foundPeople.length && !foundPages.length && <p>No hay resultados para «{term}». Pruebe con un nombre o apellido.</p>}
        </div>
      </div>

      <div className="topbar-actions">
        <button className="icon-button" aria-pressed={largeText} aria-label="Texto grande" title="Texto grande" onClick={() => toggle("largeText")}><ALargeSmall aria-hidden="true" /></button>
        <button className="icon-button" aria-pressed={highContrast} aria-label="Alto contraste" title="Alto contraste" onClick={() => toggle("highContrast")}><Contrast aria-hidden="true" /></button>
        <button className="icon-button" aria-label={`Alertas, ${openAlerts} abiertas`} title="Alertas" onClick={() => onNavigate("alerts")}>
          <Bell aria-hidden="true" />
          {openAlerts > 0 && <i className="dot" />}
        </button>
      </div>
    </header>
  )
}

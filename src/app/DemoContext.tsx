import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react"

import { alerts, people as initialPeople, type Person } from "@/data/demo"

interface DemoValue {
  people: Person[]
  addPerson: (name: string, age: number, contact: string) => void
  /** Alertas marcadas como atendidas durante esta visita. */
  attended: number[]
  toggleAttended: (id: number) => void
  openAlerts: number
}

const DemoContext = createContext<DemoValue | null>(null)

/** Estado de la demostración mientras no exista un servidor. Se reinicia al recargar. */
export function DemoProvider({ children }: { children: ReactNode }) {
  const [people, setPeople] = useState(initialPeople)
  const [attended, setAttended] = useState<number[]>([])

  const addPerson = useCallback((name: string, age: number, contact: string) => {
    setPeople((current) => [
      { id: `nueva-${current.length + 1}`, name, age, risk: "Ninguno", district: "Cusco", contact, evaluations: 0, history: [] },
      ...current,
    ])
  }, [])

  const toggleAttended = useCallback((id: number) => {
    setAttended((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]))
  }, [])

  const value = useMemo(
    () => ({ people, addPerson, attended, toggleAttended, openAlerts: alerts.length - attended.length }),
    [people, addPerson, attended, toggleAttended],
  )
  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>
}

export function useDemo() {
  const value = useContext(DemoContext)
  if (!value) throw new Error("useDemo necesita DemoProvider")
  return value
}

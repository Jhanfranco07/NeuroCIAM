/** Descarga filas como CSV que Excel abre con tildes correctas. */
export function downloadCsv(fileName: string, rows: (string | number)[][]) {
  const cell = (value: string | number) => {
    const text = String(value)
    // Una celda que empieza con = + - @ puede ejecutarse como fórmula en Excel.
    const safe = typeof value === "string" && /^[=+\-@]/.test(text) ? `'${text}` : text
    return `"${safe.replace(/"/g, '""')}"`
  }
  const content = "\ufeff" + rows.map((row) => row.map(cell).join(";")).join("\r\n")
  const url = URL.createObjectURL(new Blob([content], { type: "text/csv;charset=utf-8" }))
  const link = document.createElement("a")
  link.href = url
  link.download = fileName
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

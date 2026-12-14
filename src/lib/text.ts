const normalize = (text: string) => text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase()

/** Busca sin distinguir tildes ni mayúsculas: «maria» encuentra «María». */
export const matches = (text: string, query: string) => normalize(text).includes(normalize(query.trim()))

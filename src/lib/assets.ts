const base = import.meta.env.BASE_URL

export const image = (name: string) => `${base}img/${name}.webp`
export const video = (name: string) => `${base}video/${name}.mp4`

// SarvaJeevaID Generator — SJ-YYYY-XXXXX
const UNAMBIGUOUS_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

export function generateSarvaJeevaID(birthYear: number | string): string {
  const year = String(birthYear)
  let code = ''
  for (let i = 0; i < 5; i++) {
    code += UNAMBIGUOUS_CHARS[Math.floor(Math.random() * UNAMBIGUOUS_CHARS.length)]
  }
  return `SJ-${year}-${code}`
}

export function formatID(id: string): string {
  return id.toUpperCase().trim()
}

export function verifyIDFormat(id: string): boolean {
  return /^SJ-\d{4}-[A-Z0-9]{5}$/.test(id)
}

export function getYearFromID(id: string): number {
  return parseInt(id.split('-')[1])
}

export function seedID(birthYear: number, seed: string): string {
  let hash = 0
  for (let i = 0; i < seed.length; i++) {
    hash = ((hash << 5) - hash) + seed.charCodeAt(i)
    hash = hash & hash
  }
  const chars = UNAMBIGUOUS_CHARS
  let code = ''
  let h = Math.abs(hash)
  for (let i = 0; i < 5; i++) {
    code += chars[h % chars.length]
    h = Math.floor(h / chars.length) + 7
  }
  return `SJ-${birthYear}-${code}`
}

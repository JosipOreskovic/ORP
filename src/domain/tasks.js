import { STATUSI } from '../domain/constants'

export const todayISO = (now = new Date()) => {
  const d = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
  return d.toISOString().slice(0, 10)
}

// Broj dana do roka (negativno = prošao rok). Rok je "YYYY-MM-DD".
export function daysUntil(rok, now = new Date()) {
  const a = Date.parse(`${rok}T00:00:00Z`)
  const b = Date.parse(`${todayISO(now)}T00:00:00Z`)
  return Math.round((a - b) / 86400000)
}

// Zadatak kojem je rok prošao, a nije završen, prikazuje se kao "Kasni".
export function effectiveStatus(task, now = new Date()) {
  if (task.status === 'ZAVRSENO') return 'ZAVRSENO'
  return daysUntil(task.rok, now) < 0 ? 'KASNI' : task.status
}

export const byDeadline = (a, b) => a.rok.localeCompare(b.rok)

export function formatRok(rok) {
  const [y, m, d] = rok.split('-')
  return `${d}.${m}.${y}.`
}

export function relativeDeadline(rok, now = new Date()) {
  const n = daysUntil(rok, now)
  if (n === 0) return 'danas'
  if (n === 1) return 'sutra'
  if (n > 1) return `za ${n} dana`
  return `prije ${-n} dana`
}

export const STATUS_LABEL = STATUSI

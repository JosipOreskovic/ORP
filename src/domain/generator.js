import { todayISO } from './tasks'

// Zadani predlošci (primjeri); voditelj ih u aplikaciji može mijenjati.
export const ZADANI_PREDLOSCI = [
  { naziv: 'Prijava PDV-a', vrste: ['DOO', 'JDOO', 'OBRT'], uvjet: 'pdvObveznik', ucestalost: 'MJESECNO', rokDan: 20, rokMjesec: 1, podsjetnikDana: 5, prioritet: 'VISOK' },
  { naziv: 'JOPPD obrazac', vrste: ['DOO', 'JDOO', 'OBRT'], uvjet: 'imaZaposlenike', ucestalost: 'MJESECNO', rokDan: 15, rokMjesec: 1, podsjetnikDana: 5, prioritet: 'VISOK' },
  { naziv: 'Doprinosi paušalista', vrste: ['OBRT'], uvjet: 'pausalist', ucestalost: 'MJESECNO', rokDan: 15, rokMjesec: 1, podsjetnikDana: 3, prioritet: 'SREDNJI' },
  { naziv: 'Godišnji financijski izvještaj', vrste: ['DOO', 'JDOO'], uvjet: '', ucestalost: 'GODISNJE', rokDan: 30, rokMjesec: 4, podsjetnikDana: 14, prioritet: 'VISOK' },
  { naziv: 'Godišnji financijski izvještaj udruge', vrste: ['UDRUGA'], uvjet: '', ucestalost: 'GODISNJE', rokDan: 28, rokMjesec: 2, podsjetnikDana: 14, prioritet: 'SREDNJI' },
  { naziv: 'Tromjesečni obračun', vrste: ['UDRUGA', 'OBRT'], uvjet: '', ucestalost: 'TROMJESECNO', rokDan: 15, rokMjesec: 1, podsjetnikDana: 7, prioritet: 'NIZAK' },
]

export function appliesTo(predlozak, klijent) {
  if (!predlozak.vrste.includes(klijent.vrsta)) return false
  return !predlozak.uvjet || !!klijent[predlozak.uvjet]
}

const pad = (n) => String(n).padStart(2, '0')
const daysInMonth = (y, m) => new Date(Date.UTC(y, m, 0)).getUTCDate() // m = 1..12
const iso = (y, m, d) => `${y}-${pad(m)}-${pad(Math.min(d, daysInMonth(y, m)))}`

// Rokovi predloška u razdoblju [od, do] (oba "YYYY-MM-DD", uključivo).
export function deadlinesBetween(predlozak, od, do_) {
  const out = []
  const y0 = Number(od.slice(0, 4))
  const y1 = Number(do_.slice(0, 4))
  for (let y = y0; y <= y1; y++) {
    for (let m = 1; m <= 12; m++) {
      const ok =
        predlozak.ucestalost === 'MJESECNO' ||
        (predlozak.ucestalost === 'TROMJESECNO' && m % 3 === 0) ||
        (predlozak.ucestalost === 'GODISNJE' && m === predlozak.rokMjesec)
      if (!ok) continue
      const rok = iso(y, m, predlozak.rokDan)
      if (rok >= od && rok <= do_) out.push(rok)
    }
  }
  return out
}

// Zadaci koje treba stvoriti za klijenta u idućih `mjeseci` mjeseci; preskače već postojeće.
export function generateTasks(klijent, predlosci, { postojeci = [], mjeseci = 3, now = new Date() } = {}) {
  const od = todayISO(now)
  const kraj = new Date(now)
  kraj.setMonth(kraj.getMonth() + mjeseci)
  const do_ = todayISO(kraj)
  const imaje = new Set(postojeci.map((t) => `${t.klijentId}|${t.predlozakId}|${t.rok}`))
  const out = []
  for (const p of predlosci.filter((x) => appliesTo(x, klijent))) {
    for (const rok of deadlinesBetween(p, od, do_)) {
      if (imaje.has(`${klijent.id}|${p.id}|${rok}`)) continue
      out.push({
        naslov: p.naziv,
        klijentId: klijent.id,
        klijentNaziv: klijent.naziv,
        rok,
        prioritet: p.prioritet,
        status: 'NOVO',
        odgovorna: '',
        odgovornaIme: '',
        opis: '',
        predlozakId: p.id,
        podsjetnikDana: p.podsjetnikDana,
        automatski: true,
      })
    }
  }
  return out
}

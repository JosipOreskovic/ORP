import { daysUntil, relativeDeadline } from './tasks'

// Obavijesti se izvode iz zadataka: kasne li ili je rok unutar razdoblja podsjetnika.
export function buildNotifications(tasks, now = new Date()) {
  const out = []
  for (const t of tasks) {
    if (t.status === 'ZAVRSENO') continue
    const n = daysUntil(t.rok, now)
    if (n < 0) {
      out.push({ id: `${t.id}-kasni`, tezina: 0, tekst: `Zadatak "${t.naslov}" (${t.klijentNaziv}) kasni ${-n} d.`, zadatakId: t.id })
    } else if (n <= (t.podsjetnikDana ?? 3)) {
      out.push({ id: `${t.id}-rok`, tezina: 1, tekst: `Rok za "${t.naslov}" (${t.klijentNaziv}) je ${relativeDeadline(t.rok, now)}.`, zadatakId: t.id })
    }
  }
  return out.sort((a, b) => a.tezina - b.tezina)
}

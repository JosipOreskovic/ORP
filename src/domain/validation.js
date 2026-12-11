// Provjera OIB-a prema ISO 7064 (MOD 11,10).
export function isValidOib(oib) {
  if (typeof oib !== 'string' || !/^\d{11}$/.test(oib)) return false
  let a = 10
  for (let i = 0; i < 10; i++) {
    a = (a + Number(oib[i])) % 10
    if (a === 0) a = 10
    a = (a * 2) % 11
  }
  let kontrolna = 11 - a
  if (kontrolna === 10) kontrolna = 0
  return kontrolna === Number(oib[10])
}

export function validateClient(c) {
  const errors = {}
  if (!c.naziv || !c.naziv.trim()) errors.naziv = 'Naziv je obavezan.'
  if (!isValidOib(c.oib || '')) errors.oib = 'OIB nije ispravan (11 znamenki).'
  if (!c.vrsta) errors.vrsta = 'Odaberi vrstu klijenta.'
  return errors
}

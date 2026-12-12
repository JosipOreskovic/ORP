import { describe, expect, it } from 'vitest'
import { appliesTo, deadlinesBetween, generateTasks, ZADANI_PREDLOSCI } from '../src/domain/generator'

const predlosci = ZADANI_PREDLOSCI.map((p, i) => ({ ...p, id: `p${i}` }))
const now = new Date('2026-12-05T10:00:00')
const doo = { id: 'k1', naziv: 'Alfa d.o.o.', vrsta: 'DOO', pdvObveznik: true, imaZaposlenike: false }

describe('appliesTo', () => {
  const pdv = predlosci[0]
  it('poštuje vrstu klijenta i uvjet', () => {
    expect(appliesTo(pdv, doo)).toBe(true)
    expect(appliesTo(pdv, { ...doo, pdvObveznik: false })).toBe(false)
    expect(appliesTo(pdv, { ...doo, vrsta: 'UDRUGA' })).toBe(false)
  })
})

describe('deadlinesBetween', () => {
  it('mjesečni rok ograničava na zadnji dan kraćeg mjeseca', () => {
    const p = { ucestalost: 'MJESECNO', rokDan: 31 }
    expect(deadlinesBetween(p, '2027-02-01', '2027-02-28')).toEqual(['2027-02-28'])
  })
  it('tromjesečni rokovi pripadaju mjesecima 3, 6, 9, 12', () => {
    const p = { ucestalost: 'TROMJESECNO', rokDan: 15 }
    expect(deadlinesBetween(p, '2027-01-01', '2027-12-31')).toEqual(['2027-03-15', '2027-06-15', '2027-09-15', '2027-12-15'])
  })
  it('godišnji rok je jednom godišnje i prelazi granicu godine', () => {
    const p = { ucestalost: 'GODISNJE', rokDan: 28, rokMjesec: 2 }
    expect(deadlinesBetween(p, '2026-12-05', '2027-03-05')).toEqual(['2027-02-28'])
  })
})

describe('generateTasks', () => {
  it('stvara zadatke samo za primjenjive predloške u idućim mjesecima', () => {
    const t = generateTasks(doo, predlosci, { now })
    expect(t.length).toBeGreaterThan(0)
    expect(t.every((x) => x.klijentId === 'k1' && x.status === 'NOVO' && x.automatski)).toBe(true)
    expect(t.some((x) => x.naslov === 'Prijava PDV-a' && x.rok === '2026-12-20')).toBe(true)
    expect(t.some((x) => x.naslov === 'JOPPD obrazac')).toBe(false) // nema zaposlenike
  })
  it('ne duplicira već postojeće zadatke', () => {
    const prvi = generateTasks(doo, predlosci, { now })
    const postojeci = prvi.map((t, i) => ({ ...t, id: `t${i}` }))
    expect(generateTasks(doo, predlosci, { now, postojeci })).toEqual([])
  })
})

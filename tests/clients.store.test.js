import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('../src/services/firebase', () => ({ db: {}, auth: {}, app: {} }))
vi.mock('../src/services/db', () => ({
  listDocs: vi.fn(async () => [
    { id: '1', naziv: 'Alfa d.o.o.', oib: '69435151530', vrsta: 'DOO' },
    { id: '2', naziv: 'Udruga Gama', oib: '11111111111', vrsta: 'UDRUGA' },
  ]),
  addItem: vi.fn(async (_c, d) => ({ id: '3', ...d })),
  updateItem: vi.fn(async () => {}),
  removeItem: vi.fn(async () => {}),
  getItem: vi.fn(async () => null),
}))

import { useClientsStore } from '../src/stores/clients'

describe('clients store', () => {
  beforeEach(() => setActivePinia(createPinia()))

  it('učitava i pretražuje po nazivu, OIB-u i vrsti', async () => {
    const s = useClientsStore()
    await s.load()
    expect(s.items).toHaveLength(2)
    expect(s.search('alfa')).toHaveLength(1)
    expect(s.search('1111')[0].naziv).toBe('Udruga Gama')
    expect(s.search('', 'UDRUGA')).toHaveLength(1)
  })
  it('dodaje, ažurira i uklanja klijenta', async () => {
    const s = useClientsStore()
    await s.load()
    await s.add({ naziv: 'Beta j.d.o.o.', oib: '22222222222', vrsta: 'JDOO' })
    expect(s.items).toHaveLength(3)
    await s.update('3', { naziv: 'Beta usluge' })
    expect(s.byId('3').naziv).toBe('Beta usluge')
    await s.remove('3')
    expect(s.byId('3')).toBeUndefined()
  })
})

import { describe, expect, it } from 'vitest'
import { buildNotifications } from '../src/domain/notifications'

const now = new Date('2026-12-05T10:00:00')
const t = (id, rok, status = 'NOVO', podsjetnikDana = 5) => ({ id, naslov: `Z${id}`, klijentNaziv: 'Alfa', rok, status, podsjetnikDana })

describe('buildNotifications', () => {
  it('prijavljuje zadatke koji kasne prije podsjetnika', () => {
    const o = buildNotifications([t('a', '2026-12-08'), t('b', '2026-12-01')], now)
    expect(o.map((x) => x.zadatakId)).toEqual(['b', 'a'])
    expect(o[0].tekst).toContain('kasni')
  })
  it('preskače završene i daleke rokove', () => {
    expect(buildNotifications([t('a', '2026-12-01', 'ZAVRSENO'), t('b', '2027-01-30')], now)).toEqual([])
  })
})

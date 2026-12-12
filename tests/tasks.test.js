import { describe, expect, it } from 'vitest'
import { daysUntil, effectiveStatus, formatRok, relativeDeadline } from '../src/domain/tasks'

const now = new Date('2026-12-05T10:00:00')

describe('rokovi zadataka', () => {
  it('računa broj dana do roka', () => {
    expect(daysUntil('2026-12-05', now)).toBe(0)
    expect(daysUntil('2026-12-10', now)).toBe(5)
    expect(daysUntil('2026-12-01', now)).toBe(-4)
  })
  it('opisuje rok riječima', () => {
    expect(relativeDeadline('2026-12-05', now)).toBe('danas')
    expect(relativeDeadline('2026-12-06', now)).toBe('sutra')
    expect(relativeDeadline('2026-12-10', now)).toBe('za 5 dana')
    expect(relativeDeadline('2026-12-03', now)).toBe('prije 2 dana')
  })
  it('formatira datum', () => expect(formatRok('2026-02-28')).toBe('28.02.2026.'))
  it('prošli rok nezavršenog zadatka je "Kasni"', () => {
    expect(effectiveStatus({ status: 'U_TIJEKU', rok: '2026-12-01' }, now)).toBe('KASNI')
  })
  it('završen zadatak nikad ne kasni', () => {
    expect(effectiveStatus({ status: 'ZAVRSENO', rok: '2026-12-01' }, now)).toBe('ZAVRSENO')
  })
  it('zadatak u budućnosti zadržava svoj status', () => {
    expect(effectiveStatus({ status: 'NOVO', rok: '2026-12-20' }, now)).toBe('NOVO')
  })
})

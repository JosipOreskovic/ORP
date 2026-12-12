import { describe, expect, it, vi } from 'vitest'

vi.mock('../src/services/firebase', () => ({ db: {}, auth: {}, app: {} }))

import { authGuard } from '../src/router'

const to = (name, meta = {}) => ({ name, meta })

describe('authGuard', () => {
  it('neprijavljenog šalje na prijavu', () => {
    expect(authGuard({ isLoggedIn: false })(to('nadzorna', { requiresAuth: true }))).toEqual({ name: 'prijava' })
  })
  it('računovođi zabranjuje stranice voditelja', () => {
    const auth = { isLoggedIn: true, isVoditelj: false }
    expect(authGuard(auth)(to('predlosci', { requiresAuth: true, requiresVoditelj: true }))).toEqual({ name: 'nadzorna' })
  })
  it('voditelju dopušta predloške, a prijavljenog ne vraća na prijavu', () => {
    const auth = { isLoggedIn: true, isVoditelj: true }
    expect(authGuard(auth)(to('predlosci', { requiresAuth: true, requiresVoditelj: true }))).toBe(true)
    expect(authGuard(auth)(to('prijava'))).toEqual({ name: 'nadzorna' })
  })
})

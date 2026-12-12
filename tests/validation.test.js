import { describe, expect, it } from 'vitest'
import { isValidOib, validateClient } from '../src/domain/validation'

describe('isValidOib', () => {
  it('prihvaća ispravan OIB', () => expect(isValidOib('69435151530')).toBe(true))
  it('odbija pogrešnu kontrolnu znamenku', () => expect(isValidOib('69435151531')).toBe(false))
  it('odbija krivu duljinu i znakove', () => {
    expect(isValidOib('123')).toBe(false)
    expect(isValidOib('6943515153a')).toBe(false)
    expect(isValidOib(null)).toBe(false)
  })
})

describe('validateClient', () => {
  it('vraća greške za prazan unos', () => {
    const e = validateClient({ naziv: ' ', oib: '', vrsta: '' })
    expect(Object.keys(e).sort()).toEqual(['naziv', 'oib', 'vrsta'])
  })
  it('nema grešaka za ispravnog klijenta', () => {
    expect(validateClient({ naziv: 'Alfa d.o.o.', oib: '69435151530', vrsta: 'DOO' })).toEqual({})
  })
})

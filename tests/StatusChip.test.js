import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import StatusChip from '../src/components/StatusChip.vue'

describe('StatusChip', () => {
  it('prikazuje hrvatski naziv statusa', () => {
    expect(mount(StatusChip, { props: { status: 'CEKA_KLIJENTA' } }).text()).toBe('Čeka klijenta')
  })
  it('status "Kasni" je crvene boje', () => {
    expect(mount(StatusChip, { props: { status: 'KASNI' } }).classes()).toContain('text-red-800')
  })
})

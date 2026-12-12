import { defineStore } from 'pinia'
import { ZADANI_PREDLOSCI } from '../domain/generator'
import { addItem, listDocs, removeItem } from '../services/db'

export const useTemplatesStore = defineStore('templates', {
  state: () => ({ items: [], loaded: false }),
  actions: {
    async load(force = false) {
      if (this.loaded && !force) return
      this.items = await listDocs('predlosci', 'naziv')
      this.loaded = true
    },
    async add(data) {
      const p = await addItem('predlosci', data)
      this.items.push(p)
      return p
    },
    async remove(id) {
      await removeItem('predlosci', id)
      this.items = this.items.filter((p) => p.id !== id)
    },
    async seedDefaults() {
      for (const p of ZADANI_PREDLOSCI) await this.add(p)
    },
  },
})

import { defineStore } from 'pinia'
import { addItem, getItem, listDocs, removeItem, updateItem } from '../services/db'

export const useClientsStore = defineStore('clients', {
  state: () => ({ items: [], loaded: false, loading: false }),
  getters: {
    byId: (s) => (id) => s.items.find((c) => c.id === id),
    search: (s) => (text = '', vrsta = '') => {
      const t = text.trim().toLowerCase()
      return s.items.filter(
        (c) =>
          (!vrsta || c.vrsta === vrsta) &&
          (!t || c.naziv.toLowerCase().includes(t) || (c.oib || '').includes(t)),
      )
    },
  },
  actions: {
    async load(force = false) {
      if (this.loaded && !force) return
      this.loading = true
      try {
        this.items = await listDocs('klijenti', 'naziv')
        this.loaded = true
      } finally {
        this.loading = false
      }
    },
    async fetchOne(id) {
      const local = this.byId(id)
      if (local) return local
      const c = await getItem('klijenti', id)
      if (c) this.items.push(c)
      return c
    },
    async add(data) {
      const novi = await addItem('klijenti', { ...data, kreirano: new Date().toISOString() })
      this.items.push(novi)
      this.items.sort((a, b) => a.naziv.localeCompare(b.naziv, 'hr'))
      return novi
    },
    async update(id, data) {
      await updateItem('klijenti', id, data)
      const i = this.items.findIndex((c) => c.id === id)
      if (i >= 0) this.items[i] = { ...this.items[i], ...data }
    },
    async remove(id) {
      await removeItem('klijenti', id)
      this.items = this.items.filter((c) => c.id !== id)
    },
  },
})

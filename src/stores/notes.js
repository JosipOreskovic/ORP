import { defineStore } from 'pinia'
import { addItem, listDocs, removeItem } from '../services/db'

export const useNotesStore = defineStore('notes', {
  state: () => ({ items: [], loaded: false }),
  getters: {
    forClient: (s) => (klijentId) =>
      s.items.filter((n) => n.klijentId === klijentId).sort((a, b) => b.kreirano.localeCompare(a.kreirano)),
  },
  actions: {
    async load(force = false) {
      if (this.loaded && !force) return
      this.items = await listDocs('biljeske')
      this.loaded = true
    },
    async add({ klijentId, tekst, autorId, autorIme }) {
      const n = await addItem('biljeske', {
        klijentId,
        tekst: tekst.trim(),
        autorId,
        autorIme,
        kreirano: new Date().toISOString(),
      })
      this.items.push(n)
      return n
    },
    async remove(id) {
      await removeItem('biljeske', id)
      this.items = this.items.filter((n) => n.id !== id)
    },
    async removeForClient(klijentId) {
      const ids = this.items.filter((n) => n.klijentId === klijentId).map((n) => n.id)
      await Promise.all(ids.map((id) => removeItem('biljeske', id)))
      this.items = this.items.filter((n) => n.klijentId !== klijentId)
    },
  },
})

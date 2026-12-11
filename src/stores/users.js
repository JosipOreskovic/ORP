import { defineStore } from 'pinia'
import { listDocs } from '../services/db'

export const useUsersStore = defineStore('users', {
  state: () => ({ items: [], loaded: false }),
  getters: {
    nameOf: (s) => (id) => s.items.find((u) => u.id === id)?.ime || '—',
  },
  actions: {
    async load() {
      if (this.loaded) return
      this.items = await listDocs('korisnici')
      this.loaded = true
    },
  },
})

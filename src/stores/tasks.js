import { defineStore } from 'pinia'
import { byDeadline, effectiveStatus } from '../domain/tasks'
import { addItem, listDocs, removeItem, updateItem } from '../services/db'

export const useTasksStore = defineStore('tasks', {
  state: () => ({ items: [], loaded: false, loading: false }),
  getters: {
    sorted: (s) => [...s.items].sort(byDeadline),
    forClient: (s) => (klijentId) => s.items.filter((t) => t.klijentId === klijentId).sort(byDeadline),
    filter: (s) => ({ prioritet = '', status = '', odgovorna = '' } = {}) =>
      [...s.items]
        .filter(
          (t) =>
            (!prioritet || t.prioritet === prioritet) &&
            (!status || effectiveStatus(t) === status) &&
            (!odgovorna || t.odgovorna === odgovorna),
        )
        .sort(byDeadline),
    overdueCount: (s) => s.items.filter((t) => effectiveStatus(t) === 'KASNI').length,
  },
  actions: {
    async load(force = false) {
      if (this.loaded && !force) return
      this.loading = true
      try {
        this.items = await listDocs('zadaci', 'rok')
        this.loaded = true
      } finally {
        this.loading = false
      }
    },
    async add(data) {
      const novi = await addItem('zadaci', { status: 'NOVO', ...data, kreirano: new Date().toISOString() })
      this.items.push(novi)
      return novi
    },
    async addMany(list) {
      const out = []
      for (const t of list) out.push(await this.add(t))
      return out
    },
    async update(id, data) {
      await updateItem('zadaci', id, data)
      const i = this.items.findIndex((t) => t.id === id)
      if (i >= 0) this.items[i] = { ...this.items[i], ...data }
    },
    setStatus(id, status) {
      return this.update(id, { status })
    },
    async remove(id) {
      await removeItem('zadaci', id)
      this.items = this.items.filter((t) => t.id !== id)
    },
    async removeForClient(klijentId) {
      const ids = this.items.filter((t) => t.klijentId === klijentId).map((t) => t.id)
      await Promise.all(ids.map((id) => removeItem('zadaci', id)))
      this.items = this.items.filter((t) => t.klijentId !== klijentId)
    },
  },
})

import { defineStore } from 'pinia'
import { ULOGE } from '../domain/constants'
import * as authService from '../services/auth'
import { getItem, setItem } from '../services/db'

export const useAuthStore = defineStore('auth', {
  state: () => ({ user: null, profile: null, ready: false, error: '' }),
  getters: {
    isLoggedIn: (s) => !!s.user,
    isVoditelj: (s) => s.profile?.uloga === ULOGE.VODITELJ,
    displayName: (s) => s.profile?.ime || s.user?.email || '',
  },
  actions: {
    // Čeka prvo stanje Firebase Autha; sigurno je pozvati više puta.
    init() {
      if (!this._initPromise) {
        this._initPromise = new Promise((resolve) => {
          authService.watchAuth(async (user) => {
            this.user = user
            this.profile = user ? await this.loadProfile(user) : null
            this.ready = true
            resolve()
          })
        })
      }
      return this._initPromise
    },
    async loadProfile(user) {
      const existing = await getItem('korisnici', user.uid)
      if (existing) return existing
      const profile = { ime: user.email, email: user.email, uloga: ULOGE.RACUNOVODJA }
      return setItem('korisnici', user.uid, profile)
    },
    async login(email, password) {
      this.error = ''
      try {
        await authService.login(email, password)
        return true
      } catch {
        this.error = 'Neispravan e-mail ili lozinka.'
        return false
      }
    },
    async logout() {
      await authService.logout()
      this.user = null
      this.profile = null
    },
  },
})

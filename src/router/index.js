import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const routes = [
  { path: '/prijava', name: 'prijava', component: () => import('../views/LoginView.vue') },
  {
    path: '/',
    component: () => import('../components/AppLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      { path: '', name: 'nadzorna', component: () => import('../views/DashboardView.vue') },
      { path: 'klijenti', name: 'klijenti', component: () => import('../views/ClientsView.vue') },
      { path: 'zadaci', name: 'zadaci', component: () => import('../views/TasksView.vue') },
      { path: 'predlosci', name: 'predlosci', component: () => import('../views/TemplatesView.vue'), meta: { requiresVoditelj: true } },
      { path: 'klijenti/:id', name: 'klijent', component: () => import('../views/ClientDetailView.vue') },
    ],
  },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({ history: createWebHistory(), routes })

export function authGuard(auth) {
  return (to) => {
    if (to.meta.requiresAuth && !auth.isLoggedIn) return { name: 'prijava' }
    if (to.meta.requiresVoditelj && !auth.isVoditelj) return { name: 'nadzorna' }
    if (to.name === 'prijava' && auth.isLoggedIn) return { name: 'nadzorna' }
    return true
  }
}

router.beforeEach(async (to) => {
  const auth = useAuthStore()
  await auth.init()
  return authGuard(auth)(to)
})

export default router

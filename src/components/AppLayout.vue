<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()
const router = useRouter()

const links = computed(() => [
  { to: '/', label: 'Nadzorna ploča', exact: true },
  { to: '/klijenti', label: 'Klijenti' },
  { to: '/zadaci', label: 'Zadaci' },
  ...(auth.isVoditelj ? [{ to: '/predlosci', label: 'Predlošci obveza' }] : []),
])

async function odjava() {
  await auth.logout()
  router.push({ name: 'prijava' })
}
</script>

<template>
  <div class="flex min-h-screen">
    <aside class="w-60 shrink-0 bg-brand-900 text-white flex flex-col p-4 gap-1.5">
      <div class="px-3 pb-5 pt-2 text-xl font-bold">ORP</div>
      <RouterLink
        v-for="l in links"
        :key="l.to"
        :to="l.to"
        class="rounded-lg px-3 py-2.5 font-medium text-indigo-100 hover:bg-white/10"
        :active-class="l.exact ? '' : '!bg-brand-600 !text-white'"
        exact-active-class="!bg-brand-600 !text-white"
      >
        {{ l.label }}
      </RouterLink>
      <div class="mt-auto px-3 text-sm text-indigo-200">{{ auth.displayName }}</div>
      <button class="rounded-lg px-3 py-2.5 text-left text-indigo-200 hover:bg-white/10" @click="odjava">
        Odjava
      </button>
    </aside>
    <main class="flex-1 p-8">
      <RouterView />
    </main>
  </div>
</template>

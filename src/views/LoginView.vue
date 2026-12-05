<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()
const router = useRouter()
const email = ref('')
const lozinka = ref('')
const radi = ref(false)

async function prijava() {
  radi.value = true
  const ok = await auth.login(email.value, lozinka.value)
  radi.value = false
  if (ok) router.push({ name: 'nadzorna' })
}
</script>

<template>
  <main class="min-h-screen flex items-center justify-center">
    <form class="w-[420px] rounded-xl border border-slate-200 bg-white p-8 space-y-4" @submit.prevent="prijava">
      <div class="text-xl font-bold text-brand-600">ORP</div>
      <h1 class="text-3xl font-bold">Prijava</h1>
      <p class="text-slate-600">Organizator računovodstvenih poslova</p>
      <label class="block space-y-1.5">
        <span class="text-sm font-semibold">E-mail</span>
        <input v-model="email" type="email" required autocomplete="username"
          class="w-full rounded-lg border border-slate-400 px-3 py-2.5" />
      </label>
      <label class="block space-y-1.5">
        <span class="text-sm font-semibold">Lozinka</span>
        <input v-model="lozinka" type="password" required autocomplete="current-password"
          class="w-full rounded-lg border border-slate-400 px-3 py-2.5" />
      </label>
      <p v-if="auth.error" class="text-sm text-red-700" role="alert">{{ auth.error }}</p>
      <button type="submit" :disabled="radi"
        class="w-full rounded-lg bg-brand-600 py-3 font-semibold text-white disabled:opacity-60">
        Prijavi se
      </button>
    </form>
  </main>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import ClientForm from '../components/ClientForm.vue'
import { VRSTE_KLIJENTA } from '../domain/constants'
import { generateForClient } from '../services/generation'
import { useClientsStore } from '../stores/clients'

const clients = useClientsStore()
const pretraga = ref('')
const vrsta = ref('')
const prikaziFormu = ref(false)
const poruka = ref('')

onMounted(() => clients.load())
const popis = computed(() => clients.search(pretraga.value, vrsta.value))

async function spremi(data, { generiraj = true } = {}) {
  const novi = await clients.add(data)
  prikaziFormu.value = false
  if (!generiraj) {
    poruka.value = 'Klijent je spremljen (bez automatskih zadataka).'
    return
  }
  const n = await generateForClient(novi)
  poruka.value = n ? `Klijent je spremljen i generirano je ${n} zadataka.` : 'Klijent je spremljen.'
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h1 class="text-3xl font-bold">Klijenti</h1>
      <button class="rounded-lg bg-brand-600 px-5 py-3 font-semibold text-white" @click="prikaziFormu = true">
        Novi klijent
      </button>
    </div>

    <p v-if="poruka" class="rounded-lg bg-green-50 p-3 text-green-800" role="status">{{ poruka }}</p>
    <ClientForm v-if="prikaziFormu" @save="spremi" @cancel="prikaziFormu = false" />

    <div class="flex gap-3 rounded-xl border border-slate-200 bg-white p-5">
      <label class="flex-1 space-y-1.5">
        <span class="text-sm font-semibold">Pretraži klijente</span>
        <input v-model="pretraga" placeholder="Naziv ili OIB"
          class="w-full rounded-lg border border-slate-400 px-3 py-2.5" />
      </label>
      <label class="flex-1 space-y-1.5">
        <span class="text-sm font-semibold">Vrsta</span>
        <select v-model="vrsta" class="w-full rounded-lg border border-slate-400 px-3 py-2.5">
          <option value="">Sve vrste</option>
          <option v-for="(naziv, k) in VRSTE_KLIJENTA" :key="k" :value="k">{{ naziv }}</option>
        </select>
      </label>
    </div>

    <div class="rounded-xl border border-slate-200 bg-white p-5">
      <p v-if="clients.loading" class="text-slate-500">Učitavanje…</p>
      <p v-else-if="!popis.length" class="text-slate-500">Nema klijenata.</p>
      <table v-else class="w-full text-left">
        <thead class="text-sm text-slate-600">
          <tr><th class="p-2">Klijent</th><th class="p-2">Vrsta</th><th class="p-2">OIB</th></tr>
        </thead>
        <tbody>
          <tr v-for="c in popis" :key="c.id" class="border-t border-slate-200">
            <td class="p-3">
              <RouterLink :to="{ name: 'klijent', params: { id: c.id } }" class="font-semibold text-brand-600 underline">
                {{ c.naziv }}
              </RouterLink>
            </td>
            <td class="p-3">{{ VRSTE_KLIJENTA[c.vrsta] }}</td>
            <td class="p-3">{{ c.oib }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

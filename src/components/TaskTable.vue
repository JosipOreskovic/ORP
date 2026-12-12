<script setup>
import { PRIORITETI, STATUSI } from '../domain/constants'
import { effectiveStatus, formatRok } from '../domain/tasks'
import StatusChip from './StatusChip.vue'

defineProps({ tasks: { type: Array, required: true }, showClient: { type: Boolean, default: true } })
const emit = defineEmits(['status', 'remove'])

function obrisi(t) {
  if (window.confirm(`Obrisati zadatak „${t.naslov}“?`)) emit('remove', t.id)
}
const ODABIR = ['NOVO', 'U_TIJEKU', 'CEKA_KLIJENTA', 'ZAVRSENO']
</script>

<template>
  <p v-if="!tasks.length" class="text-slate-500">Nema zadataka.</p>
  <table v-else class="w-full text-left">
    <thead class="text-sm text-slate-600">
      <tr>
        <th class="p-2">Zadatak</th>
        <th v-if="showClient" class="p-2">Klijent</th>
        <th class="p-2">Rok</th><th class="p-2">Prioritet</th><th class="p-2">Odgovoran</th><th class="p-2">Status</th><th class="p-2"><span class="sr-only">Radnje</span></th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="t in tasks" :key="t.id" class="border-t border-slate-200">
        <td class="p-3 font-semibold">{{ t.naslov }}</td>
        <td v-if="showClient" class="p-3">
          <RouterLink :to="{ name: 'klijent', params: { id: t.klijentId } }" class="font-semibold text-brand-600 underline">
            {{ t.klijentNaziv }}
          </RouterLink>
        </td>
        <td class="p-3">{{ formatRok(t.rok) }}</td>
        <td class="p-3">{{ PRIORITETI[t.prioritet] }}</td>
        <td class="p-3">{{ t.odgovornaIme || '—' }}</td>
        <td class="p-3">
          <div class="flex items-center gap-2">
            <StatusChip :status="effectiveStatus(t)" />
            <select :value="t.status" class="rounded border border-slate-300 px-1 py-0.5 text-xs"
              :aria-label="`Status zadatka ${t.naslov}`" @change="emit('status', t.id, $event.target.value)">
              <option v-for="s in ODABIR" :key="s" :value="s">{{ STATUSI[s] }}</option>
            </select>
          </div>
        </td>
        <td class="p-3">
          <button class="rounded-lg border border-red-300 bg-white px-3 py-1.5 text-sm font-semibold text-red-700 hover:bg-red-50" :aria-label="`Obriši zadatak ${t.naslov}`" @click="obrisi(t)">
            Obriši
          </button>
        </td>
      </tr>
    </tbody>
  </table>
</template>

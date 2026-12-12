<script setup>
import { computed, onMounted } from 'vue'
import { buildNotifications } from '../domain/notifications'
import { daysUntil, formatRok, relativeDeadline } from '../domain/tasks'
import { useClientsStore } from '../stores/clients'
import { useTasksStore } from '../stores/tasks'

const tasks = useTasksStore()
const clients = useClientsStore()
onMounted(() => Promise.all([tasks.load(), clients.load()]))

const otvoreni = computed(() => tasks.sorted.filter((t) => t.status !== 'ZAVRSENO'))
const ovajTjedan = computed(() => otvoreni.value.filter((t) => { const n = daysUntil(t.rok); return n >= 0 && n <= 7 }).length)
const nadolazeci = computed(() => otvoreni.value.filter((t) => daysUntil(t.rok) >= 0).slice(0, 5))
const obavijesti = computed(() => buildNotifications(tasks.items))
</script>

<template>
  <div class="space-y-6">
    <h1 class="text-3xl font-bold">Nadzorna ploča</h1>
    <div class="grid grid-cols-3 gap-4">
      <div class="rounded-xl border border-slate-200 bg-white p-5"><div class="text-sm text-slate-600">Zadaci ovaj tjedan</div><div class="text-3xl font-bold">{{ ovajTjedan }}</div></div>
      <div class="rounded-xl border border-slate-200 bg-white p-5"><div class="text-sm text-slate-600">Zadaci koji kasne</div><div class="text-3xl font-bold text-red-800">{{ tasks.overdueCount }}</div></div>
      <div class="rounded-xl border border-slate-200 bg-white p-5"><div class="text-sm text-slate-600">Aktivni klijenti</div><div class="text-3xl font-bold">{{ clients.items.length }}</div></div>
    </div>
    <div class="grid grid-cols-[3fr_2fr] items-start gap-6">
      <section class="rounded-xl border border-slate-200 bg-white p-5">
        <h2 class="mb-2 text-lg font-semibold">Nadolazeći rokovi</h2>
        <p v-if="!nadolazeci.length" class="text-slate-500">Nema nadolazećih rokova.</p>
        <RouterLink v-for="t in nadolazeci" :key="t.id" to="/zadaci" class="flex items-center justify-between border-t border-slate-200 py-3 first:border-0">
          <span><span class="font-semibold">{{ t.naslov }}</span><br /><span class="text-sm text-slate-600">{{ t.klijentNaziv }}</span></span>
          <span class="text-sm font-semibold">{{ formatRok(t.rok) }} · {{ relativeDeadline(t.rok) }}</span>
        </RouterLink>
      </section>
      <section class="rounded-xl border border-slate-200 bg-white p-5">
        <h2 class="mb-2 text-lg font-semibold">Obavijesti</h2>
        <p v-if="!obavijesti.length" class="text-slate-500">Nema obavijesti.</p>
        <p v-for="o in obavijesti" :key="o.id" class="border-t border-slate-200 py-2 text-sm first:border-0"
          :class="o.tezina === 0 ? 'text-red-800' : ''">{{ o.tekst }}</p>
      </section>
    </div>
  </div>
</template>

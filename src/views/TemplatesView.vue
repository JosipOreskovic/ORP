<script setup>
import { onMounted, reactive, ref } from 'vue'
import { PRIORITETI, UCESTALOSTI, VRSTE_KLIJENTA } from '../domain/constants'
import { useClientsStore } from '../stores/clients'
import { useTemplatesStore } from '../stores/templates'
import { generateForClient } from '../services/generation'

const templates = useTemplatesStore()
const clients = useClientsStore()
const UVJETI = { '': 'Bez uvjeta', pdvObveznik: 'PDV obveznik', imaZaposlenike: 'Ima zaposlenike', pausalist: 'Paušalist' }
const prikaziFormu = ref(false)
const poruka = ref('')
const form = reactive({ naziv: '', vrste: ['DOO'], uvjet: '', ucestalost: 'MJESECNO', rokDan: 15, rokMjesec: 1, podsjetnikDana: 5, prioritet: 'SREDNJI' })

onMounted(() => Promise.all([templates.load(), clients.load()]))

async function spremi() {
  if (!form.naziv.trim() || !form.vrste.length) return
  await templates.add({ ...form, naziv: form.naziv.trim(), rokDan: Number(form.rokDan), rokMjesec: Number(form.rokMjesec), podsjetnikDana: Number(form.podsjetnikDana) })
  prikaziFormu.value = false
}

async function generirajSve() {
  let ukupno = 0
  for (const k of clients.items) ukupno += await generateForClient(k)
  poruka.value = `Generirano zadataka: ${ukupno}.`
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-start justify-between">
      <div class="max-w-2xl space-y-1">
        <h1 class="text-3xl font-bold">Predlošci ponavljajućih obveza</h1>
        <p class="text-slate-600">Na temelju predložaka sustav automatski generira zadatke za klijente. Zakonske rokove prije korištenja provjerite.</p>
      </div>
      <div class="flex gap-3">
        <button class="rounded-lg border border-slate-400 bg-white px-5 py-3 font-semibold" @click="generirajSve">Generiraj zadatke</button>
        <button class="rounded-lg bg-brand-600 px-5 py-3 font-semibold text-white" @click="prikaziFormu = true">Novi predložak</button>
      </div>
    </div>
    <p v-if="poruka" class="rounded-lg bg-green-50 p-3 text-green-800" role="status">{{ poruka }}</p>

    <form v-if="prikaziFormu" class="space-y-4 rounded-xl border border-slate-200 bg-white p-5" @submit.prevent="spremi">
      <div class="grid grid-cols-3 gap-4">
        <label class="space-y-1.5"><span class="text-sm font-semibold">Naziv obveze</span>
          <input v-model="form.naziv" class="w-full rounded-lg border border-slate-400 px-3 py-2.5" /></label>
        <label class="space-y-1.5"><span class="text-sm font-semibold">Učestalost</span>
          <select v-model="form.ucestalost" class="w-full rounded-lg border border-slate-400 px-3 py-2.5">
            <option v-for="(n, k) in UCESTALOSTI" :key="k" :value="k">{{ n }}</option></select></label>
        <label class="space-y-1.5"><span class="text-sm font-semibold">Uvjet</span>
          <select v-model="form.uvjet" class="w-full rounded-lg border border-slate-400 px-3 py-2.5">
            <option v-for="(n, k) in UVJETI" :key="k" :value="k">{{ n }}</option></select></label>
        <label class="space-y-1.5"><span class="text-sm font-semibold">Dan roka u mjesecu</span>
          <input v-model="form.rokDan" type="number" min="1" max="31" class="w-full rounded-lg border border-slate-400 px-3 py-2.5" /></label>
        <label v-if="form.ucestalost === 'GODISNJE'" class="space-y-1.5"><span class="text-sm font-semibold">Mjesec roka (1–12)</span>
          <input v-model="form.rokMjesec" type="number" min="1" max="12" class="w-full rounded-lg border border-slate-400 px-3 py-2.5" /></label>
        <label class="space-y-1.5"><span class="text-sm font-semibold">Podsjetnik (dana prije)</span>
          <input v-model="form.podsjetnikDana" type="number" min="0" class="w-full rounded-lg border border-slate-400 px-3 py-2.5" /></label>
        <label class="space-y-1.5"><span class="text-sm font-semibold">Prioritet</span>
          <select v-model="form.prioritet" class="w-full rounded-lg border border-slate-400 px-3 py-2.5">
            <option v-for="(n, k) in PRIORITETI" :key="k" :value="k">{{ n }}</option></select></label>
      </div>
      <fieldset class="flex flex-wrap gap-5">
        <legend class="mb-1 text-sm font-semibold">Vrste klijenata</legend>
        <label v-for="(n, k) in VRSTE_KLIJENTA" :key="k" class="flex items-center gap-2">
          <input v-model="form.vrste" type="checkbox" :value="k" /> {{ n }}</label>
      </fieldset>
      <div class="flex gap-3">
        <button type="submit" class="rounded-lg bg-brand-600 px-5 py-3 font-semibold text-white">Spremi predložak</button>
        <button type="button" class="rounded-lg border border-slate-400 bg-white px-5 py-3 font-semibold" @click="prikaziFormu = false">Odustani</button>
      </div>
    </form>

    <div class="rounded-xl border border-slate-200 bg-white p-5">
      <div v-if="!templates.items.length" class="space-y-3">
        <p class="text-slate-500">Još nema predložaka.</p>
        <button class="rounded-lg border border-slate-400 bg-white px-5 py-3 font-semibold" @click="templates.seedDefaults()">Učitaj zadane predloške</button>
      </div>
      <table v-else class="w-full text-left">
        <thead class="text-sm text-slate-600"><tr>
          <th class="p-2">Obveza</th><th class="p-2">Vrsta klijenta</th><th class="p-2">Uvjet</th><th class="p-2">Učestalost</th><th class="p-2">Podsjetnik</th><th class="p-2"></th></tr></thead>
        <tbody>
          <tr v-for="p in templates.items" :key="p.id" class="border-t border-slate-200">
            <td class="p-3 font-semibold">{{ p.naziv }}</td>
            <td class="p-3">{{ p.vrste.map((v) => VRSTE_KLIJENTA[v]).join(', ') }}</td>
            <td class="p-3">{{ UVJETI[p.uvjet || ''] }}</td>
            <td class="p-3">{{ UCESTALOSTI[p.ucestalost] }}</td>
            <td class="p-3">{{ p.podsjetnikDana }} dana prije</td>
            <td class="p-3"><button class="rounded-lg border border-red-300 bg-white px-3 py-1.5 text-sm font-semibold text-red-700 hover:bg-red-50" @click="templates.remove(p.id)">Ukloni</button></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

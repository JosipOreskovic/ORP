<script setup>
import { reactive, ref } from 'vue'
import { VRSTE_KLIJENTA } from '../domain/constants'
import { validateClient } from '../domain/validation'

const props = defineProps({ initial: { type: Object, default: () => ({}) } })
const emit = defineEmits(['save', 'cancel'])

const form = reactive({
  naziv: '',
  oib: '',
  vrsta: 'DOO',
  pdvObveznik: false,
  imaZaposlenike: false,
  pausalist: false,
  ...props.initial,
})
const errors = ref({})
const jeNovi = !props.initial.naziv
const generiraj = ref(true)

function submit() {
  errors.value = validateClient(form)
  if (Object.keys(errors.value).length === 0) emit('save', { ...form, naziv: form.naziv.trim() }, { generiraj: generiraj.value })
}
</script>

<template>
  <form class="space-y-4 rounded-xl border border-slate-200 bg-white p-5" @submit.prevent="submit">
    <div class="grid grid-cols-2 gap-4">
      <label class="space-y-1.5">
        <span class="text-sm font-semibold">Naziv</span>
        <input v-model="form.naziv" class="w-full rounded-lg border border-slate-400 px-3 py-2.5" />
        <span v-if="errors.naziv" class="text-sm text-red-700">{{ errors.naziv }}</span>
      </label>
      <label class="space-y-1.5">
        <span class="text-sm font-semibold">OIB</span>
        <input v-model="form.oib" inputmode="numeric" maxlength="11"
          class="w-full rounded-lg border border-slate-400 px-3 py-2.5" />
        <span v-if="errors.oib" class="text-sm text-red-700">{{ errors.oib }}</span>
      </label>
    </div>
    <label class="block max-w-md space-y-1.5">
      <span class="text-sm font-semibold">Vrsta klijenta</span>
      <select v-model="form.vrsta" class="w-full rounded-lg border border-slate-400 px-3 py-2.5">
        <option v-for="(naziv, k) in VRSTE_KLIJENTA" :key="k" :value="k">{{ naziv }}</option>
      </select>
    </label>
    <div class="flex flex-wrap gap-6">
      <label class="flex items-center gap-2"><input v-model="form.pdvObveznik" type="checkbox" /> PDV obveznik</label>
      <label class="flex items-center gap-2"><input v-model="form.imaZaposlenike" type="checkbox" /> Ima zaposlenike</label>
      <label v-if="form.vrsta === 'OBRT'" class="flex items-center gap-2">
        <input v-model="form.pausalist" type="checkbox" /> Paušalni obrt
      </label>
    </div>
    <label v-if="jeNovi" class="flex items-center gap-2">
      <input v-model="generiraj" type="checkbox" /> Automatski generiraj zadatke prema predlošcima
    </label>
    <div class="flex gap-3">
      <button type="submit" class="rounded-lg bg-brand-600 px-5 py-3 font-semibold text-white">Spremi</button>
      <button type="button" class="rounded-lg border border-slate-400 bg-white px-5 py-3 font-semibold"
        @click="emit('cancel')">Odustani</button>
    </div>
  </form>
</template>

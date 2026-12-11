<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { PRIORITETI } from '../domain/constants'
import { useClientsStore } from '../stores/clients'
import { useUsersStore } from '../stores/users'

const props = defineProps({ klijentId: { type: String, default: '' } })
const emit = defineEmits(['save', 'cancel'])
const clients = useClientsStore()
const users = useUsersStore()

onMounted(() => Promise.all([clients.load(), users.load()]))

const form = reactive({ naslov: '', klijentId: props.klijentId, rok: '', prioritet: 'NIZAK', odgovorna: '', opis: '' })
const error = ref('')
const klijenti = computed(() => clients.items)

function submit() {
  if (!form.naslov.trim() || !form.klijentId || !form.rok) {
    error.value = 'Naslov, klijent i rok su obavezni.'
    return
  }
  const k = clients.byId(form.klijentId)
  emit('save', {
    ...form,
    naslov: form.naslov.trim(),
    klijentNaziv: k?.naziv || '',
    odgovornaIme: form.odgovorna ? users.nameOf(form.odgovorna) : '',
  })
}
</script>

<template>
  <form class="space-y-4 rounded-xl border border-slate-200 bg-white p-5" @submit.prevent="submit">
    <div class="grid grid-cols-2 gap-4">
      <label class="space-y-1.5">
        <span class="text-sm font-semibold">Naslov</span>
        <input v-model="form.naslov" class="w-full rounded-lg border border-slate-400 px-3 py-2.5" />
      </label>
      <label class="space-y-1.5">
        <span class="text-sm font-semibold">Klijent</span>
        <select v-model="form.klijentId" :disabled="!!klijentId" class="w-full rounded-lg border border-slate-400 px-3 py-2.5">
          <option value="" disabled>Odaberi klijenta</option>
          <option v-for="k in klijenti" :key="k.id" :value="k.id">{{ k.naziv }}</option>
        </select>
      </label>
      <label class="space-y-1.5">
        <span class="text-sm font-semibold">Rok</span>
        <input v-model="form.rok" type="date" class="w-full rounded-lg border border-slate-400 px-3 py-2.5" />
      </label>
      <label class="space-y-1.5">
        <span class="text-sm font-semibold">Prioritet</span>
        <select v-model="form.prioritet" class="w-full rounded-lg border border-slate-400 px-3 py-2.5">
          <option v-for="(n, k) in PRIORITETI" :key="k" :value="k">{{ n }}</option>
        </select>
      </label>
      <label class="space-y-1.5">
        <span class="text-sm font-semibold">Odgovorna osoba</span>
        <select v-model="form.odgovorna" class="w-full rounded-lg border border-slate-400 px-3 py-2.5">
          <option value="">Nije dodijeljeno</option>
          <option v-for="u in users.items" :key="u.id" :value="u.id">{{ u.ime }}</option>
        </select>
      </label>
    </div>
    <label class="block space-y-1.5">
      <span class="text-sm font-semibold">Opis</span>
      <textarea v-model="form.opis" rows="2" class="w-full rounded-lg border border-slate-400 px-3 py-2.5" />
    </label>
    <p v-if="error" class="text-sm text-red-700" role="alert">{{ error }}</p>
    <div class="flex gap-3">
      <button type="submit" class="rounded-lg bg-brand-600 px-5 py-3 font-semibold text-white">Spremi zadatak</button>
      <button type="button" class="rounded-lg border border-slate-400 bg-white px-5 py-3 font-semibold"
        @click="emit('cancel')">Odustani</button>
    </div>
  </form>
</template>

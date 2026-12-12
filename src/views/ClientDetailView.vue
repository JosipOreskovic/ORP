<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import TaskForm from '../components/TaskForm.vue'
import TaskTable from '../components/TaskTable.vue'
import { VRSTE_KLIJENTA } from '../domain/constants'
import { useAuthStore } from '../stores/auth'
import { useClientsStore } from '../stores/clients'
import { useNotesStore } from '../stores/notes'
import { useTasksStore } from '../stores/tasks'

const route = useRoute()
const router = useRouter()
const clients = useClientsStore()
const tasks = useTasksStore()
const notes = useNotesStore()
const auth = useAuthStore()

const klijent = ref(null)
const nijePronadjen = ref(false)
const prikaziFormu = ref(false)
const novaBiljeska = ref('')

onMounted(async () => {
  klijent.value = await clients.fetchOne(route.params.id)
  nijePronadjen.value = !klijent.value
  await Promise.all([tasks.load(), notes.load()])
})

const zadaci = computed(() => tasks.forClient(route.params.id))
const biljeske = computed(() => notes.forClient(route.params.id))

async function spremiZadatak(data) {
  await tasks.add(data)
  prikaziFormu.value = false
}

async function spremiBiljesku() {
  if (!novaBiljeska.value.trim()) return
  await notes.add({
    klijentId: route.params.id,
    tekst: novaBiljeska.value,
    autorId: auth.user?.uid,
    autorIme: auth.displayName,
  })
  novaBiljeska.value = ''
}

async function obrisiKlijenta() {
  const n = zadaci.value.length
  const poruka = `Obrisati klijenta „${klijent.value.naziv}“ zajedno sa zadacima (${n}) i bilješkama (${biljeske.value.length})? Radnja se ne može poništiti.`
  if (!window.confirm(poruka)) return
  await Promise.all([tasks.removeForClient(klijent.value.id), notes.removeForClient(klijent.value.id)])
  await clients.remove(klijent.value.id)
  router.push({ name: 'klijenti' })
}

async function obrisiBiljesku(n) {
  if (window.confirm('Obrisati ovu bilješku?')) await notes.remove(n.id)
}

const datum = (iso) => new Date(iso).toLocaleDateString('hr-HR')
</script>

<template>
  <div class="space-y-6">
    <RouterLink to="/klijenti" class="text-sm text-brand-600 underline">‹ Svi klijenti</RouterLink>
    <p v-if="nijePronadjen">Klijent nije pronađen.</p>
    <template v-else-if="klijent">
      <div class="flex items-start justify-between">
        <div>
          <h1 class="text-3xl font-bold">{{ klijent.naziv }}</h1>
          <p class="mt-1 text-slate-600">
            {{ VRSTE_KLIJENTA[klijent.vrsta] }}
            <template v-if="klijent.pdvObveznik"> · PDV obveznik</template>
            <template v-if="klijent.imaZaposlenike"> · ima zaposlenike</template>
            · OIB {{ klijent.oib }}
          </p>
        </div>
        <div class="flex gap-3">
          <button class="rounded-lg border border-red-300 bg-white px-5 py-3 font-semibold text-red-700 hover:bg-red-50" @click="obrisiKlijenta">
            Obriši klijenta
          </button>
          <button class="rounded-lg bg-brand-600 px-5 py-3 font-semibold text-white" @click="prikaziFormu = true">
            Dodaj zadatak
          </button>
        </div>
      </div>

      <TaskForm v-if="prikaziFormu" :klijent-id="klijent.id" @save="spremiZadatak" @cancel="prikaziFormu = false" />

      <div class="grid grid-cols-[3fr_2fr] items-start gap-6">
        <section class="space-y-3 rounded-xl border border-slate-200 bg-white p-5">
          <h2 class="text-lg font-semibold">Zadaci klijenta</h2>
          <TaskTable :tasks="zadaci" :show-client="false" @status="(id, s) => tasks.setStatus(id, s)" @remove="(id) => tasks.remove(id)" />
        </section>
        <section class="space-y-3 rounded-xl border border-slate-200 bg-white p-5">
          <h2 class="text-lg font-semibold">Bilješke</h2>
          <p v-if="!biljeske.length" class="text-slate-500">Nema bilješki.</p>
          <article v-for="n in biljeske" :key="n.id" class="border-t border-slate-200 pt-3 first:border-0 first:pt-0">
            <div class="text-sm text-slate-600">{{ datum(n.kreirano) }} · {{ n.autorIme }}</div>
            <p class="text-sm">{{ n.tekst }}</p>
            <button class="mt-2 rounded-lg border border-red-300 bg-white px-3 py-1.5 text-sm font-semibold text-red-700 hover:bg-red-50" @click="obrisiBiljesku(n)">Obriši</button>
          </article>
          <label class="block space-y-1.5">
            <span class="text-sm font-semibold">Nova bilješka</span>
            <textarea v-model="novaBiljeska" rows="3" class="w-full rounded-lg border border-slate-400 px-3 py-2.5" />
          </label>
          <button class="rounded-lg bg-brand-600 px-5 py-3 font-semibold text-white" @click="spremiBiljesku">
            Spremi bilješku
          </button>
        </section>
      </div>
    </template>
  </div>
</template>

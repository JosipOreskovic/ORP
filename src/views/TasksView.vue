<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import TaskForm from '../components/TaskForm.vue'
import TaskTable from '../components/TaskTable.vue'
import { PRIORITETI, STATUSI } from '../domain/constants'
import { useTasksStore } from '../stores/tasks'
import { useUsersStore } from '../stores/users'

const tasks = useTasksStore()
const users = useUsersStore()
const prikaziFormu = ref(false)
const filter = reactive({ prioritet: '', status: '', odgovorna: '' })

onMounted(() => Promise.all([tasks.load(), users.load()]))
const popis = computed(() => tasks.filter(filter))

async function spremi(data) {
  await tasks.add(data)
  prikaziFormu.value = false
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h1 class="text-3xl font-bold">Zadaci</h1>
      <button class="rounded-lg bg-brand-600 px-5 py-3 font-semibold text-white" @click="prikaziFormu = true">
        Novi zadatak
      </button>
    </div>

    <TaskForm v-if="prikaziFormu" @save="spremi" @cancel="prikaziFormu = false" />

    <div class="grid grid-cols-3 gap-3 rounded-xl border border-slate-200 bg-white p-5">
      <label class="space-y-1.5">
        <span class="text-sm font-semibold">Prioritet</span>
        <select v-model="filter.prioritet" class="w-full rounded-lg border border-slate-400 px-3 py-2.5">
          <option value="">Svi</option>
          <option v-for="(n, k) in PRIORITETI" :key="k" :value="k">{{ n }}</option>
        </select>
      </label>
      <label class="space-y-1.5">
        <span class="text-sm font-semibold">Status</span>
        <select v-model="filter.status" class="w-full rounded-lg border border-slate-400 px-3 py-2.5">
          <option value="">Svi</option>
          <option v-for="(n, k) in STATUSI" :key="k" :value="k">{{ n }}</option>
        </select>
      </label>
      <label class="space-y-1.5">
        <span class="text-sm font-semibold">Odgovorna osoba</span>
        <select v-model="filter.odgovorna" class="w-full rounded-lg border border-slate-400 px-3 py-2.5">
          <option value="">Svi</option>
          <option v-for="u in users.items" :key="u.id" :value="u.id">{{ u.ime }}</option>
        </select>
      </label>
    </div>

    <div class="rounded-xl border border-slate-200 bg-white p-5">
      <p v-if="tasks.loading" class="text-slate-500">Učitavanje…</p>
      <TaskTable v-else :tasks="popis" @status="(id, s) => tasks.setStatus(id, s)" @remove="(id) => tasks.remove(id)" />
    </div>
  </div>
</template>

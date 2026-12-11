<script setup>
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { VRSTE_KLIJENTA } from '../domain/constants'
import { useClientsStore } from '../stores/clients'

const route = useRoute()
const clients = useClientsStore()
const klijent = ref(null)
const nijePronadjen = ref(false)

onMounted(async () => {
  klijent.value = await clients.fetchOne(route.params.id)
  nijePronadjen.value = !klijent.value
})
</script>

<template>
  <div class="space-y-6">
    <RouterLink to="/klijenti" class="text-sm text-brand-600 underline">‹ Svi klijenti</RouterLink>
    <p v-if="nijePronadjen">Klijent nije pronađen.</p>
    <template v-else-if="klijent">
      <div>
        <h1 class="text-3xl font-bold">{{ klijent.naziv }}</h1>
        <p class="mt-1 text-slate-600">
          {{ VRSTE_KLIJENTA[klijent.vrsta] }}
          <template v-if="klijent.pdvObveznik"> · PDV obveznik</template>
          <template v-if="klijent.imaZaposlenike"> · ima zaposlenike</template>
          · OIB {{ klijent.oib }}
        </p>
      </div>
    </template>
  </div>
</template>

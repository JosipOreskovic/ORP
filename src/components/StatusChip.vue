<script setup>
import { computed } from 'vue'
import { STATUSI } from '../domain/constants'

const props = defineProps({ status: { type: String, required: true } })
const stil = {
  NOVO: 'bg-slate-200 text-slate-700',
  U_TIJEKU: 'bg-blue-100 text-blue-800',
  CEKA_KLIJENTA: 'bg-amber-100 text-amber-800',
  KASNI: 'bg-red-100 text-red-800',
  ZAVRSENO: 'bg-green-100 text-green-800',
}
const klasa = computed(() => stil[props.status] || stil.NOVO)
</script>

<template>
  <span class="inline-block rounded-full px-2.5 py-1 text-xs font-semibold" :class="klasa">
    {{ STATUSI[status] }}
  </span>
</template>

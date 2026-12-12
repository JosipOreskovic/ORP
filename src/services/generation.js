import { generateTasks } from '../domain/generator'
import { useTasksStore } from '../stores/tasks'
import { useTemplatesStore } from '../stores/templates'

// Stvara zadatke za klijenta prema predlošcima; vraća broj novih zadataka.
export async function generateForClient(klijent, { mjeseci = 3 } = {}) {
  const templates = useTemplatesStore()
  const tasks = useTasksStore()
  await Promise.all([templates.load(), tasks.load()])
  const novi = generateTasks(klijent, templates.items, { postojeci: tasks.items, mjeseci })
  await tasks.addMany(novi)
  return novi.length
}

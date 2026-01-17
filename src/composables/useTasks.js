import { ref, computed, watch } from 'vue'
import { getTasksFromApi } from '../apis/apisTasks'
export function useTasks() {
    const tasks = ref([])
    const isLoading = ref(false)
    const errorMessage = ref('')

    const finishedTasksCount = computed(() => tasks.value.filter(t => t.completed).length)

    const addTask = (text) => {
        if (!text.trim()) return
        tasks.value.push({ id: Date.now(), text, completed: false })
    }

    const removeTask = (id) => {
        tasks.value = tasks.value.filter(t => t.id !== id)
    }

    const moveTask = (id, direction) => {
        const index = tasks.value.findIndex(t => t.id === id)
        const newIndex = direction === 'up' ? index - 1 : index + 1
        if (newIndex >= 0 && newIndex < tasks.value.length) {
            [tasks.value[index], tasks.value[newIndex]] = [tasks.value[newIndex], tasks.value[index]]
        }
    }

    const toggleAll = () => {
        const allDone = tasks.value.every(t => t.completed)
        tasks.value.forEach(t => t.completed = !allDone)
    }

    watch(tasks, (newVal) => {
        localStorage.setItem('my_tasks', JSON.stringify(newVal))
    }, { deep: true })

    const fetchApiTasks = async () => {
        isLoading.value = true
        errorMessage.value = ''
        try {
            const data = await getTasksFromApi() 
            tasks.value = data 
        } catch (e) {
            errorMessage.value = e.message
        } finally {
            isLoading.value = false
        }
    }

    return { tasks, isLoading, errorMessage, finishedTasksCount,fetchApiTasks, addTask, removeTask, moveTask, toggleAll }
}
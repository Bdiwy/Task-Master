<script setup>
import { ref, onMounted } from 'vue'
import { useTasks } from './composables/useTasks'
import TaskItem from './components/TaskItem.vue'

const { tasks, isLoading, errorMessage, finishedTasksCount, addTask, removeTask, moveTask, toggleAll , fetchApiTasks } = useTasks()

const newTask = ref('')
const handleAdd = () => {
    addTask(newTask.value)
    newTask.value = ''
}

onMounted(() => {
    const saved = localStorage.getItem('my_tasks')
    if (saved && JSON.parse(saved).length > 0) {
        tasks.value = JSON.parse(saved)
    } else {
        fetchApiTasks()
    }
})
</script>

<template>
    <div class="container">
        <h1>Task Master Pro</h1>
        
        <div class="stats">
            <span>Finished: {{ finishedTasksCount }}</span>
            <label>
                Check All <input type="checkbox" @change="toggleAll">
            </label>
        </div>

        <div class="input-section">
            <input v-model="newTask" @keyup.enter="handleAdd" placeholder="New task...">
            <button @click="handleAdd">Add</button>
        </div>

        <div v-if="isLoading">Loading...</div>
        <div v-else-if="errorMessage">{{ errorMessage }}</div>
        
        <div class="task-list" v-else>
            <ul>
                <TaskItem 
                    v-for="task in tasks" 
                    :key="task.id" 
                    :task="task" 
                    @delete="removeTask" 
                    @move="moveTask"
                />
            </ul>
        </div>
    </div>
</template>
<script setup>
const props = defineProps(['task'])
const emit = defineEmits(['delete', 'move'])
</script>

<template>
    <li class="task-item">
        <input type="checkbox" v-model="props.task.completed">
        <span :class="{ 'done': props.task.completed }">{{ props.task.text }}</span>
        
        <div class="actions">
            <button @click="emit('move', props.task.id, 'up')">▲</button>
            <button @click="emit('move', props.task.id, 'down')">▼</button>
            <button @click="emit('delete', props.task.id)" class="btn-del">❌</button>
        </div>
    </li>
</template>

<style scoped>
.task-item {
  display: flex;
  align-items: center;
  background: rgba(255, 255, 255, 0.03);
  padding: 14px;
  margin-bottom: 12px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.05);
  transition: all 0.3s ease;
}

.task-item:hover {
  background: rgba(255, 255, 255, 0.07);
  transform: scale(1.02);
}

input[type="checkbox"] {
  width: 20px;
  height: 20px;
  accent-color: var(--accent-color);
  margin-right: 15px;
}

span {
  flex: 1;
  font-weight: 500;
  transition: all 0.3s;
}

.done {
  text-decoration: line-through;
  color: var(--text-dim);
  opacity: 0.6;
}

.actions {
  display: flex;
  gap: 8px;
}

.actions button {
  background: #334155;
  color: white;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
}

.actions .btn-del:hover {
  background: var(--danger);
}
</style>
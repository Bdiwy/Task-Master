<script setup>
import { ref, computed } from 'vue'

const data = ref([
    { id: 1, name: 'ali' },
    { id: 2, name: 'ahmed' },
    { id: 3, name: 'sara' }
]);
newInput = ref('');
function deleteme(id) {
    data.value.pop(id);
}
</script>
<template>
    <div class="container" style="text-align:center">
        <h1>Delete Items from List</h1>
        <div>
            <p>Click the delete button to remove an item from the list.</p>
            <!-- <input type="text" placeholder="Type here to add new item" v-model="newInput" /> -->
            <!-- <button @click="data.push({ id: Date.now(), name: newInput })">Add Item</button> -->
        </div>
        <div v-if="data.length > 0">
            <ul v-for="value in data" :key="value.id">
                <li>{{ value.name }}
                    <button @click="deleteme(value.id)">Delete Me</button>
                </li>
                <br>
            </ul>
        </div>
        <p v-else>nothing in here </p>
    </div>

</template>
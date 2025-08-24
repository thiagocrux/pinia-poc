<script setup lang="ts">
import { ref } from 'vue';
import { useTaskStore } from '../stores/TaskStore';

const taskStore = useTaskStore();
const newTask = ref('');

function handleSubmit() {
  if (newTask.value.length > 0) {
    taskStore.addTask({
      id: Date.now() + Math.floor(Math.random() * 10000),
      title: newTask.value,
      isFav: false,
    });

    newTask.value = '';
  }
}
</script>

<template>
  <form @submit.prevent="handleSubmit">
    <input v-model="newTask" type="text" placeholder="I need to..." />
    <button type="submit">Add</button>
  </form>
</template>

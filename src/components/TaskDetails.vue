<script setup lang="ts">
import { useTaskStore } from '../stores/TaskStore';

interface Props {
  task: {
    id: number;
    title: string;
    isFav: boolean;
  };
}

defineProps<Props>();

const taskStore = useTaskStore();
</script>

<template>
  <div class="task">
    <h3>{{ task.title }}</h3>
    <div class="icons">
      <i @click="taskStore.deleteTask(task.id)" class="material-icons">
        delete
      </i>
      <i
        @click="taskStore.toggleFav(task.id)"
        class="material-icons"
        :class="{ active: task.isFav }"
      >
        favorite
      </i>
    </div>
  </div>
</template>

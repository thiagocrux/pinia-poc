import { defineStore } from 'pinia';

interface Task {
  id: number;
  title: string;
  isFav: boolean;
}

export const useTaskStore = defineStore('taskStore', {
  state: () => ({
    tasks: [] as Task[],
    loading: false,
  }),
  getters: {
    favs(): Task[] {
      return this.tasks.filter((task) => task.isFav);
    },
    favCount(): number {
      return this.tasks.reduce((prev, cur) => {
        return cur.isFav ? prev + 1 : prev;
      }, 0);
    },
    totalCount(): number {
      return this.tasks.length;
    },
  },
  actions: {
    async getTasks() {
      this.loading = true;
      const response = await fetch('http://localhost:3000/tasks');
      const data = await response.json();
      this.tasks = data;
      this.loading = false;
    },
    async addTask(task: Task) {
      this.tasks.push(task);

      await fetch('http://localhost:3000/tasks', {
        method: 'POST',
        body: JSON.stringify(task),
        headers: { 'Content-Type': 'application/json' },
      });
    },
    async deleteTask(id: number) {
      await fetch(`http://localhost:3000/tasks/${id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
      });

      this.tasks = this.tasks.filter((task) => task.id !== id);
    },
    async toggleFav(id: number) {
      const task = this.tasks.find((task) => task.id === id);

      if (task) {
        task.isFav = !task?.isFav;
      }

      await fetch(`http://localhost:3000/tasks/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ isFav: task?.isFav }),
        headers: { 'Content-Type': 'application/json' },
      });
    },
  },
});

import { defineStore } from 'pinia';

interface Task {
  id: number;
  title: string;
  isFav: boolean;
}

export const useTaskStore = defineStore('taskStore', {
  state: () => ({
    tasks: [
      { id: 1692799204821, title: 'Eat ramen at Ichiraku', isFav: false },
      {
        id: 1692799208765,
        title: 'Convince Sasuke to return to Konoha',
        isFav: true,
      },
      {
        id: 1692799212345,
        title: 'Protect the village from Akatsuki',
        isFav: false,
      },
      { id: 1692799205678, title: 'Become Hokage!', isFav: true },
    ],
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
    addTask(task: Task) {
      this.tasks.push(task);
    },
    deleteTask(id: number) {
      this.tasks = this.tasks.filter((task) => task.id !== id);
    },
    toggleFav(id: number) {
      const task = this.tasks.find((task) => task.id === id);

      if (task) {
        task.isFav = !task?.isFav;
      }
    },
  },
});

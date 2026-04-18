// src/store/taskStore.ts

import create from 'zustand';

interface Task {
  id: number;
  title: string;
  description?: string; // Updated to allow optional description
  completed: boolean;
}

type TaskState = {
  tasks: Task[];
  addTask: (task: Task) => void;
  updateTask: (id: number, updatedTask: Partial<Task>) => void;
  deleteTask: (id: number) => Promise<void>;
};

const useTaskStore = create<TaskState>((set, get) => ({
  tasks: [],
  addTask: (task) => set((state) => ({ tasks: [...state.tasks, task] })),
  updateTask: (id, updatedTask) =>
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === id ? { ...task, ...updatedTask } : task
      ),
    })),
  deleteTask: async (id) => {
    try {
      const response = await fetch(`/api/tasks/${id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      if (!response.ok) {
        throw new Error(`Failed to delete task with id ${id}`);
      }
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  },
}));

export default useTaskStore;

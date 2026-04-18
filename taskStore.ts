import { writable } from 'svelte/store';
import { syncTasks } from './syncTasks';

interface Task {
  id: string;
  title: string;
  dueDate: Date;
  status: 'all' | 'active' | 'done';
  priority: number;
}

// Load tasks from localStorage on initialization
const loadTasks = (): Task[] => {
  try {
    const storedTasks = localStorage.getItem('tasks');
    if (storedTasks) {
      return JSON.parse(storedTasks);
    }
  } catch (error) {
    console.error('Error loading tasks from localStorage:', error);
  }
  return [];
};

// Create a writable store with initial tasks loaded from localStorage
const taskStore = writable<Task[]>(loadTasks());

// Function to add a new task and sync it across devices
const addTask = (task: Task): void => {
  taskStore.update((tasks) => {
    const updatedTasks = [...tasks, task];
    syncAndSaveTasks(updatedTasks);
    return updatedTasks;
  });
};

// Function to update an existing task and sync it across devices
const updateTask = (id: string, updatedFields: Partial<Task>): void => {
  taskStore.update((tasks) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, ...updatedFields } : task
    );
    syncAndSaveTasks(updatedTasks);
    return updatedTasks;
  });
};

// Function to delete a task and sync it across devices
const deleteTask = (id: string): void => {
  taskStore.update((tasks) => {
    const updatedTasks = tasks.filter((task) => task.id !== id);
    syncAndSaveTasks(updatedTasks);
    return updatedTasks;
  });
};

// Function to sync tasks with the server and save them to localStorage
const syncAndSaveTasks = (tasks: Task[]): void => {
  try {
    syncTasks(tasks);
    localStorage.setItem('tasks', JSON.stringify(tasks));
  } catch (error) {
    console.error('Error syncing and saving tasks:', error);
  }
};

// Subscribe to the task store for changes
taskStore.subscribe((tasks) => {
  // Log the current state of tasks for debugging purposes
  console.log('Current Tasks:', tasks);
});

export { taskStore, addTask, updateTask, deleteTask };

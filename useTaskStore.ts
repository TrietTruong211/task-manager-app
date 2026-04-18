import { useEffect, useState } from 'react';
import { observer } from 'mobx-react-lite';

interface Task {
  id: string;
  title: string;
  dueDate: Date;
  status: 'all' | 'active' | 'done';
  priority: number;
}

// Function to get tasks from localStorage
const getTasksFromLocalStorage = (): Task[] => {
  try {
    const tasksJSON = localStorage.getItem('tasks');
    return tasksJSON ? JSON.parse(tasksJSON) : [];
  } catch (e) {
    console.error('Failed to parse tasks from localStorage', e);
    return [];
  }
};

// Function to set tasks to localStorage
const setTasksToLocalStorage = (tasks: Task[]): void => {
  try {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  } catch (e) {
    console.error('Failed to save tasks to localStorage', e);
  }
};

// Custom hook for managing task state with synchronization
const useTaskStore = () => {
  const [tasks, setTasks] = useState<Task[]>(getTasksFromLocalStorage());

  useEffect(() => {
    // Save tasks to localStorage whenever they change
    setTasksToLocalStorage(tasks);
  }, [tasks]);

  // Function to add a new task
  const addTask = (newTask: Task) => {
    setTasks(prevTasks => [...prevTasks, newTask]);
  };

  // Function to update an existing task
  const updateTask = (updatedTask: Task) => {
    setTasks(prevTasks =>
      prevTasks.map(task => (task.id === updatedTask.id ? updatedTask : task))
    );
  };

  // Function to delete a task
  const deleteTask = (taskId: string) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
  };

  return { tasks, addTask, updateTask, deleteTask };
};

export default observer(useTaskStore);

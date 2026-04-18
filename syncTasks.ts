// syncTasks.ts
import { useEffect } from 'react';
import { useTaskStore } from './useTaskStore';

const syncTasks = () => {
  const { tasks, setTasks } = useTaskStore();

  useEffect(() => {
    // Sync tasks to localStorage on every change
    const saveTasksToLocalStorage = () => {
      try {
        localStorage.setItem('tasks', JSON.stringify(tasks));
      } catch (error) {
        console.error('Failed to save tasks to localStorage:', error);
      }
    };

    const loadTasksFromLocalStorage = () => {
      try {
        const storedTasks = localStorage.getItem('tasks');
        if (storedTasks) {
          setTasks(JSON.parse(storedTasks));
        }
      } catch (error) {
        console.error('Failed to load tasks from localStorage:', error);
      }
    };

    // Load tasks from localStorage when the component mounts
    loadTasksFromLocalStorage();

    // Save tasks to localStorage whenever they change
    const unsubscribe = setTasks.subscribe(saveTasksToLocalStorage);

    return () => {
      unsubscribe();
    };
  }, [tasks, setTasks]);

  return null;
};

export default syncTasks;

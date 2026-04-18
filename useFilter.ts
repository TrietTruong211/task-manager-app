import { useState } from 'react';
import useTaskStore from '../store/useTaskStore';

const useFilter = () => {
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  const tasks = useTaskStore((state) => state.tasks);
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'all') return true;
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return false;
  });

  return { filter, setFilter, filteredTasks };
};

export default useFilter;

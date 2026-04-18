import React from 'react';
import { useTaskStore } from './useTaskStore';

const TaskItem: React.FC = () => {
  const tasks = useTaskStore((state) => state.tasks);
  const deleteTask = useTaskStore((state) => state.deleteTask);

  return (
    <ul>
      {tasks.map((task, index) => (
        <li key={index}>
          {task.description}
          <button onClick={() => deleteTask(index)}>Delete</button>
        </li>
      ))}
    </ul>
  );
};

export default TaskItem;

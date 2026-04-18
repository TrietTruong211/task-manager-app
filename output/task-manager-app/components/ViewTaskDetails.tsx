// src/components/ViewTaskDetails.tsx

import React from 'react';
import { useSelector } from 'react-redux';
import useTaskStore from '../../store/taskStore';
import { TaskItem } from './TaskItem';

const ViewTaskDetails: React.FC = () => {
  const tasks = useSelector((state) => state.tasks);
  const deleteTask = useTaskStore((state) => state.deleteTask);

  return (
    <div>
      <h1>Task Details</h1>
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onDelete={() => deleteTask(task.id)}
        />
      ))}
    </div>
  );
};

export default ViewTaskDetails;

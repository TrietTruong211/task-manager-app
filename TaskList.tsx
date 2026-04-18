import React from 'react';
import { observer } from 'mobx-react-lite';
import useTaskStore from './useTaskStore';

const TaskList: React.FC = () => {
  const taskStore = useTaskStore();

  return (
    <div className="task-list">
      <h2>Tasks</h2>
      <ul>
        {taskStore.tasks.map((task, index) => (
          <li key={index}>
            {task.title} - {task.description}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default observer(TaskList);

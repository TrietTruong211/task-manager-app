import React from 'react';
import { useTaskStore } from '../../store/taskStore';
import { Task } from '../../types/Task';

interface TaskItemProps {
  task: Task;
  handleEdit: (task: Task) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, handleEdit }) => {
  const deleteTask = useTaskStore(state => state.deleteTask);

  return (
    <div className="task-item">
      <h3>{task.title}</h3>
      {task.description && <p>{task.description}</p>}
      <button onClick={() => handleEdit(task)}>Edit</button>
      <button onClick={() => {
        if (window.confirm('Are you sure you want to delete this task?')) {
          deleteTask(task.id as number);
        }
      }}>Delete</button>
    </div>
  );
};

export default TaskItem;

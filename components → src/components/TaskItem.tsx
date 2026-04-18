import React from 'react';
import { Task } from '../../models/task';
import './TaskItem.scss';

interface TaskItemProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (taskId: number) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onEdit, onDelete }) => {
  const handleEditClick = () => {
    onEdit(task);
  };

  const handleDeleteClick = () => {
    onDelete(task.id);
  };

  return (
    <div className="task-item" role="listitem">
      <div className="task-title" aria-label={`Task Title: ${task.title}`}>
        {task.title}
      </div>
      <div className="task-due-date" aria-label={`Due Date: ${new Date(task.dueDate).toLocaleDateString()}`}>
        {new Date(task.dueDate).toLocaleDateString()}
      </div>
      <button onClick={handleEditClick} aria-label="Edit Task">
        Edit
      </button>
      <button onClick={handleDeleteClick} aria-label="Delete Task">
        Delete
      </button>
    </div>
  );
};

export default TaskItem;

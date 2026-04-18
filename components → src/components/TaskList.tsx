import React from 'react';
import { Task } from '../models/task';
import TaskItem from './TaskItem';

interface TaskListProps {
  tasks: Task[];
  filterStatus: 'all' | 'completed' | 'inProgress';
  handleEdit: (task: Task) => void;
  handleDelete: (taskId: number) => void;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, filterStatus, handleEdit, handleDelete }) => {
  const filteredTasks = tasks.filter(task => 
    filterStatus === 'all' || task.status === filterStatus
  );

  return (
    <ul>
      {filteredTasks.map(task => (
        <TaskItem 
          key={task.id} 
          task={task} 
          onEdit={handleEdit} 
          onDelete={() => handleDelete(task.id)}
        />
      ))}
    </ul>
  );
};

export default TaskList;

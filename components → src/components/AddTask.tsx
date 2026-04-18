import React, { useState } from 'react';
import './AddTask.scss';

interface Task {
  id: number;
  title: string;
  dueDate: Date; // Use consistent type Date for easier backend conversion
  completed: boolean;
}

interface AddTaskProps {
  onTaskAdded: (task: Task) => void;
}

const AddTask: React.FC<AddTaskProps> = ({ onTaskAdded }) => {
  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState<Date>(new Date());

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (title.trim() === '') {
      alert('Title cannot be empty');
      return;
    }
    // Convert dueDate to ISO string for easy backend processing
    const newTask: Task = {
      id: Date.now(),
      title,
      dueDate,
      completed: false,
    };
    onTaskAdded(newTask);
    setTitle('');
    setDueDate(new Date());
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="title">Title:</label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>
      <div>
        <label htmlFor="dueDate">Due Date:</label>
        <input
          type="date"
          id="dueDate"
          value={dueDate.toISOString().split('T')[0]}
          onChange={(e) => setDueDate(new Date(e.target.value))}
          required
        />
      </div>
      <button type="submit">Add Task</button>
    </form>
  );
};

export default AddTask;

import React, { useState } from 'react';
import { useTaskStore } from './useTaskStore';

const AddTask: React.FC = () => {
  const [taskDetails, setTaskDetails] = useState<{ title: string; description: string }>({
    title: '',
    description: ''
  });

  const { addTask } = useTaskStore();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setTaskDetails({
      ...taskDetails,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addTask(taskDetails);
      setTaskDetails({ title: '', description: '' });
      alert('Task added successfully!');
    } catch (error) {
      console.error('Error adding task:', error);
      alert('Failed to add task. Please try again later.');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="title">Title:</label>
        <input
          type="text"
          id="title"
          name="title"
          value={taskDetails.title}
          onChange={handleInputChange}
          required
        />
      </div>
      <div>
        <label htmlFor="description">Description:</label>
        <textarea
          id="description"
          name="description"
          value={taskDetails.description}
          onChange={handleInputChange}
          required
        />
      </div>
      <button type="submit">Add Task</button>
    </form>
  );
};

export default AddTask;

import React, { useState } from 'react';
import useTaskStore from './useTaskStore';

const EditModal: React.FC<{ taskId: string; onClose: () => void }> = ({ taskId, onClose }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const taskStore = useTaskStore();

  const handleEdit = async () => {
    if (taskStore && taskId) {
      try {
        await taskStore.editTask(taskId, title, description);
        onClose();
      } catch (error) {
        console.error('Failed to edit task:', error);
        alert('An error occurred while editing the task.');
      }
    }
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <span className="close-button" onClick={onClose}>&times;</span>
        <h2>Edit Task</h2>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Task Title"
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Task Description"
        />
        <button onClick={handleEdit}>Save Changes</button>
      </div>
    </div>
  );
};

export default EditModal;

import { useTaskStore } from '../store/taskStore';
import toast from 'react-hot-toast';

export const deleteTask = async (taskId: number) => {
  try {
    // Simulate an API call to delete a task
    await fetch(`/api/tasks/${taskId}`, {
      method: 'DELETE',
    });

    // Update the state after successful deletion
    useTaskStore.getState().removeTask(taskId);

    toast.success('Task deleted successfully');
  } catch (error) {
    toast.error('Failed to delete task. Please try again later.');
  }
};

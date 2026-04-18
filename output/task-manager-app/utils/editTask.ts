import { useTaskStore } from '../../store/taskStore';

export const editTask = async (taskId: string, updatedTaskData: Partial<Task>) => {
  try {
    // Update the task in the store
    useTaskStore.getState().updateTask(taskId, updatedTaskData);
    
    // Optionally, you can also update the task on the server if needed
    // await api.updateTask(taskId, updatedTaskData);

    return { success: true, message: 'Task updated successfully' };
  } catch (error) {
    console.error('Error updating task:', error);
    return { success: false, message: 'Failed to update task' };
  }
};

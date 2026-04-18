import { describe, it, expect, mockImplementation } from 'vitest';
import { deleteTask } from '../utils/deleteTask';
import { useTaskStore } from '../store/taskStore';

describe('deleteTask', () => {
  const taskId = 1;

  beforeEach(() => {
    // Mock the task store
    useTaskStore.getState.mockImplementation(() => ({
      removeTask: mockImplementation((id) => {
        console.log(`Removed task with id ${id}`);
      }),
    }));

    // Mock the fetch function
    global.fetch = jest.fn();
  });

  afterEach(() => {
    (global.fetch as jest.Mock).mockReset();
  });

  it('should delete a task and update the state', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      status: 204,
    });

    await deleteTask(taskId);

    expect(useTaskStore.getState().removeTask).toHaveBeenCalledWith(taskId);
    expect(global.fetch).toHaveBeenCalledWith(`/api/tasks/${taskId}`, {
      method: 'DELETE',
    });
  });

  it('should handle fetch errors and show an error toast', async () => {
    (global.fetch as jest.Mock).mockRejectedValue(new Error('Network error'));

    await deleteTask(taskId);

    expect(useTaskStore.getState().removeTask).not.toHaveBeenCalled();
    expect(global.fetch).toHaveBeenCalledWith(`/api/tasks/${taskId}`, {
      method: 'DELETE',
    });
  });

  it('should show a success toast on successful deletion', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      status: 204,
    });

    await deleteTask(taskId);

    expect(toast.success).toHaveBeenCalledWith('Task deleted successfully');
  });

  it('should show an error toast if the fetch fails', async () => {
    (global.fetch as jest.Mock).mockRejectedValue(new Error('Network error'));

    await deleteTask(taskId);

    expect(toast.error).toHaveBeenCalledWith('Failed to delete task. Please try again later.');
  });
});

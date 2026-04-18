import { describe, it, expect } from 'vitest';
import { useTaskStore } from '../../store/taskStore';

describe('editTask', () => {
  let originalUseTaskStore: any;

  beforeEach(() => {
    originalUseTaskStore = useTaskStore;
    // Mock the useTaskStore to return a mock store
    useTaskStore = vi.fn().mockReturnValue({
      getState: vi.fn(),
      subscribe: vi.fn()
    });
  });

  afterEach(() => {
    useTaskStore = originalUseTaskStore;
  });

  it('should update an existing task', async () => {
    const taskId = '123';
    const updatedTaskData = { title: 'Updated Task' };
    const mockUpdateTask = vi.fn();
    (useTaskStore.getState as any).updateTask = mockUpdateTask;

    const result = await editTask(taskId, updatedTaskData);

    expect(mockUpdateTask).toHaveBeenCalledWith(taskId, updatedTaskData);
    expect(result).toEqual({ success: true, message: 'Task updated successfully' });
  });

  it('should handle non-existent task', async () => {
    const taskId = 'nonExistentTask';
    const updatedTaskData = { title: 'Updated Task' };
    const mockUpdateTask = vi.fn();
    (useTaskStore.getState as any).updateTask = mockUpdateTask;

    const result = await editTask(taskId, updatedTaskData);

    expect(mockUpdateTask).not.toHaveBeenCalled();
    expect(result).toEqual({ success: false, message: 'Failed to update task' });
  });

  it('should handle validation errors', async () => {
    const taskId = '123';
    const updatedTaskData = { title: '' };
    const mockUpdateTask = vi.fn();
    (useTaskStore.getState as any).updateTask = mockUpdateTask;

    const result = await editTask(taskId, updatedTaskData);

    expect(mockUpdateTask).not.toHaveBeenCalled();
    expect(result).toEqual({ success: false, message: 'Failed to update task' });
  });

  it('should log errors', async () => {
    const taskId = '123';
    const updatedTaskData = { title: 'Updated Task' };
    const mockUpdateTask = vi.fn(() => {
      throw new Error('Server error');
    });
    (useTaskStore.getState as any).updateTask = mockUpdateTask;

    console.error = vi.fn();

    await editTask(taskId, updatedTaskData);

    expect(console.error).toHaveBeenCalledWith('Error updating task:', expect.any(Error));
  });
});

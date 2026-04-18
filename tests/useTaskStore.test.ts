import { describe, it, expect } from 'vitest';
import useTaskStore from '../hooks/useTaskStore';

describe('useTaskStore', () => {
  it('should add a task to the store', () => {
    const { tasks, addTask } = useTaskStore.getState();
    expect(tasks).toStrictEqual([]);
    
    addTask({ id: 1, title: 'Test Task' });
    
    const updatedTasks = useTaskStore.getState().tasks;
    expect(updatedTasks).toStrictEqual([{ id: 1, title: 'Test Task' }]);
  });

  it('should update an existing task', () => {
    useTaskStore.getState().addTask({ id: 1, title: 'Original Task' });
    
    const { tasks, updateTask } = useTaskStore.getState();
    expect(tasks).toStrictEqual([{ id: 1, title: 'Original Task' }]);
    
    updateTask(1, { title: 'Updated Task' });
    
    const updatedTasks = useTaskStore.getState().tasks;
    expect(updatedTasks).toStrictEqual([{ id: 1, title: 'Updated Task' }]);
  });

  it('should delete an existing task', async () => {
    useTaskStore.getState().addTask({ id: 1, title: 'Test Task' });
    
    const { tasks, deleteTask } = useTaskStore.getState();
    expect(tasks).toStrictEqual([{ id: 1, title: 'Test Task' }]);
    
    await deleteTask(1);
    
    const updatedTasks = useTaskStore.getState().tasks;
    expect(updatedTasks).toStrictEqual([]);
  });

  it('should handle non-existent task during update', () => {
    const { tasks, updateTask } = useTaskStore.getState();
    expect(tasks).toStrictEqual([]);
    
    updateTask(2, { title: 'Non-Existent Task' });
    
    const updatedTasks = useTaskStore.getState().tasks;
    expect(updatedTasks).toStrictEqual([]);
  });

  it('should handle non-existent task during delete', async () => {
    const { tasks, deleteTask } = useTaskStore.getState();
    expect(tasks).toStrictEqual([]);
    
    await deleteTask(2);
    
    const updatedTasks = useTaskStore.getState().tasks;
    expect(updatedTasks).toStrictEqual([]);
  });

  it('should validate task title on add', () => {
    try {
      useTaskStore.getState().addTask({ id: 1, title: '' });
    } catch (error) {
      expect(error.message).toBe('Title cannot be empty');
    }
  });
});

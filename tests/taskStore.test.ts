// src/store/taskStore.test.ts
import { describe, it, expect } from 'vitest';
import create from 'zustand';
import useTaskStore from '../store/taskStore';

describe('useTaskStore', () => {
  let store: ReturnType<typeof useTaskStore>;

  beforeEach(() => {
    store = useTaskStore.getState();
  });

  it('should add a task to the tasks array', () => {
    const newTask = { id: 1, title: 'New Task' };
    store.addTask(newTask);
    expect(store.tasks).toEqual([newTask]);
  });

  it('should update an existing task', () => {
    const initialTask = { id: 1, title: 'Initial Task' };
    store.addTask(initialTask);
    const updatedTask = { title: 'Updated Task' };
    store.updateTask(1, updatedTask);
    expect(store.tasks).toEqual([{ id: 1, title: 'Updated Task' }]);
  });

  it('should not update a non-existent task', () => {
    const updatedTask = { title: 'Updated Task' };
    store.updateTask(1, updatedTask);
    expect(store.tasks).toEqual([]);
  });

  it('should delete an existing task', async () => {
    const initialTask = { id: 1, title: 'Initial Task' };
    store.addTask(initialTask);
    await store.deleteTask(1);
    expect(store.tasks).toEqual([]);
  });

  it('should not delete a non-existent task', async () => {
    await store.deleteTask(1);
    expect(store.tasks).toEqual([]);
  });
});

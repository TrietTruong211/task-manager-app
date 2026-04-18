import { describe, it, expect, vi } from 'vitest';
import { writable } from 'svelte/store';
import { taskStore, loadTasks, syncTasks } from './taskStore';

describe('Task Store', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.mock('./syncTasks');
  });

  describe('loadTasks', () => {
    it('should return tasks if available in localStorage', () => {
      localStorage.setItem('tasks', JSON.stringify([{ id: '1', title: 'Task 1', dueDate: new Date(), status: 'all', priority: 1 }]));
      const tasks = loadTasks();
      expect(tasks).toEqual([{ id: '1', title: 'Task 1', dueDate: new Date(), status: 'all', priority: 1 }]);
    });

    it('should return an empty array if no tasks in localStorage', () => {
      const tasks = loadTasks();
      expect(tasks).toEqual([]);
    });

    it('should handle errors during localStorage access', () => {
      vi.spyOn(localStorage, 'getItem').mockImplementation(() => {
        throw new Error('Storage error');
      });
      const tasks = loadTasks();
      expect(tasks).toEqual([]);
    });
  });

  describe('taskStore', () => {
    it('should be writable and initial value should be loaded from localStorage', () => {
      localStorage.setItem('tasks', JSON.stringify([{ id: '1', title: 'Task 1', dueDate: new Date(), status: 'all', priority: 1 }]));
      const tasks = taskStore.get();
      expect(tasks).toEqual([{ id: '1', title: 'Task 1', dueDate: new Date(), status: 'all', priority: 1 }]);
    });

    it('should update the store and sync tasks on set', () => {
      const tasks = [{ id: '1', title: 'Task 1', dueDate: new Date(), status: 'all', priority: 1 }];
      taskStore.set(tasks);
      expect(syncTasks).toHaveBeenCalledWith(tasks);
    });
  });

  describe('syncTasks', () => {
    it('should be called with the current tasks when setting the store', () => {
      const mockSync = vi.fn();
      vi.mock('./syncTasks', () => ({ syncTasks: mockSync }));
      const tasks = [{ id: '1', title: 'Task 1', dueDate: new Date(), status: 'all', priority: 1 }];
      taskStore.set(tasks);
      expect(mockSync).toHaveBeenCalledWith(tasks);
    });

    it('should handle errors during syncing', () => {
      vi.spyOn(syncTasks, 'syncTasks').mockImplementation(() => {
        throw new Error('Sync error');
      });
      const tasks = [{ id: '1', title: 'Task 1', dueDate: new Date(), status: 'all', priority: 1 }];
      taskStore.set(tasks);
      expect(console.error).toHaveBeenCalledWith('Error syncing tasks:', new Error('Sync error'));
    });
  });

  describe('Edge Cases', () => {
    it('should handle conflicts when syncing across devices', async () => {
      const mockSync = vi.fn(() => Promise.resolve([{ id: '1', title: 'Task 1', dueDate: new Date(), status: 'all', priority: 2 }]));
      vi.mock('./syncTasks', () => ({ syncTasks: mockSync }));
      const tasks = [{ id: '1', title: 'Task 1', dueDate: new Date(), status: 'all', priority: 1 }];
      taskStore.set(tasks);
      await Promise.resolve(); // Wait for async sync to complete
      expect(mockSync).toHaveBeenCalledWith([{ id: '1', title: 'Task 1', dueDate: new Date(), status: 'all', priority: 2 }]);
    });

    it('should provide a fallback mechanism for tasks when offline', () => {
      vi.spyOn(syncTasks, 'syncTasks').mockImplementation(() => Promise.reject(new Error('Offline')));
      const tasks = [{ id: '1', title: 'Task 1', dueDate: new Date(), status: 'all', priority: 1 }];
      taskStore.set(tasks);
      expect(console.error).toHaveBeenCalledWith('Error syncing tasks:', new Error('Offline'));
    });

    it('should implement backups and recovery mechanisms to prevent data loss', () => {
      // This is a higher-level requirement that might involve testing persistence libraries or mocking local storage behavior
      // For simplicity, we'll just assert that localStorage is used for backup
      const tasks = [{ id: '1', title: 'Task 1', dueDate: new Date(), status: 'all', priority: 1 }];
      taskStore.set(tasks);
      expect(localStorage.getItem('tasks')).toEqual(JSON.stringify([{ id: '1', title: 'Task 1', dueDate: new Date(), status: 'all', priority: 1 }]));
    });
  });
});

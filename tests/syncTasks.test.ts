// __tests__/syncTasks.test.tsx
import { renderHook } from '@testing-library/react-hooks';
import useTaskStore from '../useTaskStore';
import syncTasks from '../syncTasks';

describe('syncTasks', () => {
  it('should sync tasks to localStorage on change', async () => {
    const mockSetTasks = jest.fn();
    const mockUseEffect = jest.spyOn(React, 'useEffect');
    const { result } = renderHook(() => useTaskStore());

    mockUseEffect.mockImplementation((effect) => effect());
    useTaskStore.getState().setSyncFunction(syncTasks);

    // Change tasks
    useTaskStore.getState().addTask({ id: 1, title: 'Test Task', completed: false });
    expect(mockSetTasks).toHaveBeenCalledWith([{ id: 1, title: 'Test Task', completed: false }]);
    expect(localStorage.setItem).toHaveBeenCalledWith('tasks', JSON.stringify([{ id: 1, title: 'Test Task', completed: false }]));
  });

  it('should load tasks from localStorage on component mount', async () => {
    localStorage.setItem('tasks', JSON.stringify([{ id: 1, title: 'Stored Task', completed: true }]));

    const mockUseEffect = jest.spyOn(React, 'useEffect');
    renderHook(() => useTaskStore());

    expect(mockUseEffect).toHaveBeenCalledWith(expect.any(Function));
    expect(useTaskStore.getState().tasks).toEqual([{ id: 1, title: 'Stored Task', completed: true }]);
  });

  it('should handle localStorage errors gracefully', async () => {
    localStorage.getItem = jest.fn(() => { throw new Error('Test error') });
    localStorage.setItem = jest.fn(() => { throw new Error('Test error') });

    const mockUseEffect = jest.spyOn(React, 'useEffect');
    renderHook(() => useTaskStore());

    expect(mockUseEffect).toHaveBeenCalledWith(expect.any(Function));
    expect(console.error).toHaveBeenCalledWith('Failed to save tasks to localStorage: Test error');
    expect(console.error).toHaveBeenCalledWith('Failed to load tasks from localStorage: Test error');
  });
});

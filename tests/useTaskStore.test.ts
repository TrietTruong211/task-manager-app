import { renderHook } from '@testing-library/react-hooks';
import useTaskStore, { Task } from './useTaskStore';

describe('useTaskStore', () => {
  beforeEach(() => {
    localStorage.removeItem('tasks');
  });

  it('should initialize with tasks from localStorage', () => {
    const tasks: Task[] = [
      { id: '1', title: 'Task 1', dueDate: new Date(), status: 'active', priority: 1 },
      { id: '2', title: 'Task 2', dueDate: new Date(), status: 'done', priority: 2 }
    ];
    localStorage.setItem('tasks', JSON.stringify(tasks));

    const { result } = renderHook(() => useTaskStore());

    expect(result.current.tasks).toEqual(tasks);
  });

  it('should add a task to the store', () => {
    const newTask: Task = {
      id: '3',
      title: 'New Task',
      dueDate: new Date(),
      status: 'active',
      priority: 3
    };

    const { result, rerender } = renderHook(() => useTaskStore());

    act(() => {
      result.current.addTask(newTask);
    });

    expect(result.current.tasks).toContainEqual(newTask);
    localStorage.getItem('tasks').then((storedTasks) => {
      expect(storedTasks).toEqual(JSON.stringify([newTask]));
    });
  });

  it('should remove a task from the store', () => {
    const tasks: Task[] = [
      { id: '1', title: 'Task 1', dueDate: new Date(), status: 'active', priority: 1 },
      { id: '2', title: 'Task 2', dueDate: new Date(), status: 'done', priority: 2 }
    ];
    localStorage.setItem('tasks', JSON.stringify(tasks));

    const { result, rerender } = renderHook(() => useTaskStore());

    act(() => {
      result.current.removeTask('1');
    });

    expect(result.current.tasks).not.toContainEqual({ id: '1', title: 'Task 1', dueDate: new Date(), status: 'active', priority: 1 });
    localStorage.getItem('tasks').then((storedTasks) => {
      expect(storedTasks).toEqual(JSON.stringify([{ id: '2', title: 'Task 2', dueDate: new Date(), status: 'done', priority: 2 }]));
    });
  });

  it('should update a task in the store', () => {
    const tasks: Task[] = [
      { id: '1', title: 'Task 1', dueDate: new Date(), status: 'active', priority: 1 },
      { id: '2', title: 'Task 2', dueDate: new Date(), status: 'done', priority: 2 }
    ];
    localStorage.setItem('tasks', JSON.stringify(tasks));

    const updatedTask: Task = {
      id: '1',
      title: 'Updated Task 1',
      dueDate: new Date(),
      status: 'done',
      priority: 1
    };

    const { result, rerender } = renderHook(() => useTaskStore());

    act(() => {
      result.current.updateTask(updatedTask);
    });

    expect(result.current.tasks).toContainEqual(updatedTask);
    localStorage.getItem('tasks').then((storedTasks) => {
      expect(storedTasks).toEqual(JSON.stringify([updatedTask, { id: '2', title: 'Task 2', dueDate: new Date(), status: 'done', priority: 2 }]));
    });
  });

  it('should handle conflicts during sync', () => {
    const tasks: Task[] = [
      { id: '1', title: 'Task 1', dueDate: new Date(), status: 'active', priority: 1 },
      { id: '2', title: 'Task 2', dueDate: new Date(), status: 'done', priority: 2 }
    ];
    localStorage.setItem('tasks', JSON.stringify(tasks));

    const updatedTask: Task = {
      id: '1',
      title: 'Updated Task 1',
      dueDate: new Date(),
      status: 'done',
      priority: 1
    };

    // Simulate conflict by setting tasks from another device
    localStorage.setItem('tasks', JSON.stringify([updatedTask, { id: '3', title: 'New Task', dueDate: new Date(), status: 'active', priority: 3 }]));

    const { result, rerender } = renderHook(() => useTaskStore());

    expect(result.current.tasks).toContainEqual(updatedTask);
    localStorage.getItem('tasks').then((storedTasks) => {
      expect(storedTasks).toEqual(JSON.stringify([updatedTask, { id: '3', title: 'New Task', dueDate: new Date(), status: 'active', priority: 3 }]));
    });
  });

  it('should handle offline mode by storing tasks in memory', () => {
    const useMockLocalStorage = (storageType: string) => ({
      getItem: jest.fn(),
      setItem: jest.fn()
    });

    const mockLocalStorage = useMockLocalStorage('localStorage');
    Object.defineProperty(window, 'localStorage', { value: mockLocalStorage });

    const newTask: Task = {
      id: '3',
      title: 'New Task',
      dueDate: new Date(),
      status: 'active',
      priority: 3
    };

    renderHook(() => useTaskStore());

    act(() => {
      const store = useTaskStore();
      store.addTask(newTask);
    });

    expect(mockLocalStorage.setItem).toHaveBeenCalledWith('tasks', JSON.stringify([newTask]));
  });
});

import { renderHook } from '@testing-library/react-hooks';
import useFilter from './useFilter';
import { useTaskStore } from '../store/useTaskStore';

jest.mock('../store/useTaskStore', () => ({
  useTaskStore: jest.fn(),
}));

describe('useFilter', () => {
  beforeEach(() => {
    (useTaskStore as jest.Mock).mockReturnValue({
      tasks: [
        { id: 1, title: 'Task 1', completed: false },
        { id: 2, title: 'Task 2', completed: true },
        { id: 3, title: 'Task 3', completed: false },
      ],
    });
  });

  it('should return initial state with filter "all"', () => {
    const { result } = renderHook(() => useFilter());
    expect(result.current.filter).toBe('all');
    expect(result.current.filteredTasks.length).toBe(3);
  });

  it('should update filter to "active" and return filtered tasks', () => {
    const { result, rerender } = renderHook(() => useFilter());
    rerender();
    result.current.setFilter('active');
    expect(result.current.filter).toBe('active');
    expect(result.current.filteredTasks.length).toBe(2);
  });

  it('should update filter to "completed" and return filtered tasks', () => {
    const { result, rerender } = renderHook(() => useFilter());
    rerender();
    result.current.setFilter('completed');
    expect(result.current.filter).toBe('completed');
    expect(result.current.filteredTasks.length).toBe(1);
  });

  it('should handle concurrent edits by keeping the latest state', () => {
    const { result, rerender } = renderHook(() => useFilter());
    rerender();

    // Simulate concurrent edit
    const tasksCopy = [...result.current.filteredTasks];
    tasksCopy[0].completed = true;
    (useTaskStore as jest.Mock).mockReturnValue({
      tasks: tasksCopy,
    });

    result.current.setFilter('active');
    expect(result.current.filter).toBe('active');
    expect(result.current.filteredTasks.length).toBe(2);
  });
});

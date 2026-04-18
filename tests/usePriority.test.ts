import { renderHook } from '@testing-library/react-hooks';
import usePriority from './usePriority';

describe('usePriority', () => {
  it('should initialize with medium priority', () => {
    const { result } = renderHook(() => usePriority());
    expect(result.current.priority).toBe('medium');
  });

  it('should update priority to high', () => {
    const { result, rerender } = renderHook(() => usePriority());
    act(() => {
      result.current.setPriority('high');
    });
    expect(result.current.priority).toBe('high');
  });

  it('should update priority to low', () => {
    const { result, rerender } = renderHook(() => usePriority());
    act(() => {
      result.current.setPriority('low');
    });
    expect(result.current.priority).toBe('low');
  });

  it('should handle concurrent edits by keeping the last edit', async () => {
    const { result } = renderHook(() => usePriority());

    // Simulate two concurrent edits
    const promise1 = new Promise((resolve) => {
      setTimeout(() => {
        result.current.setPriority('high');
        resolve();
      }, 100);
    });

    const promise2 = new Promise((resolve) => {
      setTimeout(() => {
        result.current.setPriority('low');
        resolve();
      }, 50);
    });

    await Promise.all([promise1, promise2]);

    expect(result.current.priority).toBe('low');
  });
});

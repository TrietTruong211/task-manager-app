import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import TaskItem from './TaskItem';
import useTaskStore from './useTaskStore';

// Mock the useTaskStore hook
jest.mock('./useTaskStore', () => {
  const tasks = ['Task 1', 'Task 2'];
  const deleteTask = jest.fn();

  return () => ({
    tasks,
    deleteTask,
  });
});

describe('TaskItem', () => {
  it('renders a list of tasks with delete buttons', () => {
    render(<TaskItem />);

    expect(screen.getByText('Task 1')).toBeInTheDocument();
    expect(screen.getByText('Task 2')).toBeInTheDocument();
    expect(screen.getAllByText('Delete').length).toBe(2);
  });

  it('calls deleteTask when the delete button is clicked', () => {
    const { getByText } = render(<TaskItem />);

    fireEvent.click(getByText('Delete'));

    expect(useTaskStore.mockReturnValue.deleteTask).toHaveBeenCalledWith(0);
  });
});

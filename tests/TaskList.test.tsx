import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useTaskStore } from './useTaskStore';
import TaskList from './TaskList';

// Mocking useTaskStore to simulate data and behavior
jest.mock('./useTaskStore', () => {
  return jest.fn(() => ({
    tasks: [{ title: 'Task 1', description: 'Description 1' }],
    addTask: jest.fn(),
    removeTask: jest.fn(),
    updateTask: jest.fn()
  }));
});

describe('TaskList', () => {
  it('renders the task list with tasks', () => {
    render(<TaskList />);
    expect(screen.getByText('Tasks')).toBeInTheDocument();
    expect(screen.getByText('Task 1 - Description 1')).toBeInTheDocument();
  });

  it('allows adding a new task', async () => {
    const addTaskMock = jest.fn();
    (useTaskStore as jest.Mock).mockReturnValueOnce({
      tasks: [{ title: 'Task 1', description: 'Description 1' }],
      addTask,
      removeTask: jest.fn(),
      updateTask: jest.fn()
    });

    render(<TaskList />);
    const input = screen.getByPlaceholderText('Add a new task');
    await userEvent.type(input, 'New Task{enter}');
    expect(addTaskMock).toHaveBeenCalledWith({ title: 'New Task', description: '' });
  });

  it('allows removing a task', async () => {
    const removeTaskMock = jest.fn();
    (useTaskStore as jest.Mock).mockReturnValueOnce({
      tasks: [{ title: 'Task 1', description: 'Description 1' }],
      addTask: jest.fn(),
      removeTask,
      updateTask: jest.fn()
    });

    render(<TaskList />);
    const deleteButton = screen.getByRole('button', { name: 'Delete Task 1' });
    await userEvent.click(deleteButton);
    expect(removeTaskMock).toHaveBeenCalledWith(0);
  });

  it('allows updating a task', async () => {
    const updateTaskMock = jest.fn();
    (useTaskStore as jest.Mock).mockReturnValueOnce({
      tasks: [{ title: 'Task 1', description: 'Description 1' }],
      addTask: jest.fn(),
      removeTask: jest.fn(),
      updateTask
    });

    render(<TaskList />);
    const input = screen.getByText('Task 1 - Description 1').closest('li')?.querySelector('input');
    if (input) {
      await userEvent.type(input, 'Updated Description{enter}');
      expect(updateTaskMock).toHaveBeenCalledWith(0, { title: 'Task 1', description: 'Updated Description' });
    }
  });

  it('handles offline mode by displaying a message', () => {
    (useTaskStore as jest.Mock).mockReturnValueOnce({
      tasks: [{ title: 'Task 1', description: 'Description 1' }],
      addTask: jest.fn(),
      removeTask: jest.fn(),
      updateTask: jest.fn()
    });

    render(<TaskList />);
    expect(screen.getByText('Offline mode')).toBeInTheDocument();
  });
});

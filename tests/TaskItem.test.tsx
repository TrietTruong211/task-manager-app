import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useTaskStore } from '../../store/taskStore';
import { TaskItem } from '../TaskItem';

jest.mock('../../store/taskStore', () => ({
  useTaskStore: jest.fn(),
}));

describe('TaskItem', () => {
  const mockTask = {
    id: 1,
    title: 'Test Task',
    description: 'This is a test task.',
  };

  const mockHandleEdit = jest.fn();
  const mockDeleteTask = jest.fn();

  beforeEach(() => {
    useTaskStore.mockReturnValue({
      deleteTask: mockDeleteTask,
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders task title and description', () => {
    render(<TaskItem task={mockTask} handleEdit={mockHandleEdit} />);
    expect(screen.getByText(mockTask.title)).toBeInTheDocument();
    expect(screen.getByText(mockTask.description)).toBeInTheDocument();
  });

  it('calls handleEdit when edit button is clicked', () => {
    render(<TaskItem task={mockTask} handleEdit={mockHandleEdit} />);
    fireEvent.click(screen.getByText('Edit'));
    expect(mockHandleEdit).toHaveBeenCalledWith(mockTask);
  });

  it('calls deleteTask when delete button is clicked and confirms deletion', async () => {
    userEvent.setup();
    render(<TaskItem task={mockTask} handleEdit={mockHandleEdit} />);
    await userEvent.click(screen.getByText('Delete'));
    expect(window.confirm).toHaveBeenCalledWith('Are you sure you want to delete this task?');
    expect(mockDeleteTask).toHaveBeenCalledWith(1);
  });

  it('does not call deleteTask when delete button is clicked and cancels deletion', async () => {
    userEvent.setup();
    window.confirm = jest.fn().mockReturnValue(false);
    render(<TaskItem task={mockTask} handleEdit={mockHandleEdit} />);
    await userEvent.click(screen.getByText('Delete'));
    expect(window.confirm).toHaveBeenCalledWith('Are you sure you want to delete this task?');
    expect(mockDeleteTask).not.toHaveBeenCalled();
  });
});

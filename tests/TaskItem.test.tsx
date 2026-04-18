import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TaskItem from './TaskItem';
import { Task } from '../../models/task';

describe('TaskItem Component', () => {
  const task: Task = {
    id: 1,
    title: 'Test Task',
    dueDate: new Date().toISOString(),
    completed: false
  };

  const mockOnEdit = jest.fn();
  const mockOnDelete = jest.fn();

  beforeEach(() => {
    render(<TaskItem task={task} onEdit={mockOnEdit} onDelete={mockOnDelete} />);
  });

  it('renders the task title', () => {
    expect(screen.getByText(task.title)).toBeInTheDocument();
  });

  it('renders the due date in a readable format', () => {
    const dueDateElement = screen.getByText(/Due Date:/);
    expect(dueDateElement).toHaveAccessibleName(`Due Date: ${new Date(task.dueDate).toLocaleDateString()}`);
  });

  it('calls onEdit when edit button is clicked', () => {
    const editButton = screen.getByRole('button', { name: 'Edit' });
    fireEvent.click(editButton);
    expect(mockOnEdit).toHaveBeenCalledWith(task);
  });

  it('calls onDelete when delete button is clicked', () => {
    const deleteButton = screen.getByRole('button', { name: 'Delete' });
    fireEvent.click(deleteButton);
    expect(mockOnDelete).toHaveBeenCalledWith(task.id);
  });

  // Edge Cases

  it('does not render task with empty title', () => {
    const emptyTask: Task = { ...task, title: '' };
    render(<TaskItem task={emptyTask} onEdit={mockOnEdit} onDelete={mockOnDelete} />);
    expect(screen.queryByText(task.title)).not.toBeInTheDocument();
  });

  it('does not render task with invalid date format', () => {
    const invalidDateTask: Task = { ...task, dueDate: 'invalid-date' };
    render(<TaskItem task={invalidDateTask} onEdit={mockOnEdit} onDelete={mockOnDelete} />);
    expect(screen.queryByText(/Due Date:/)).not.toBeInTheDocument();
  });

  it('does not render duplicate tasks', () => {
    const duplicateTasks = [task, task];
    duplicateTasks.forEach((t) => {
      render(<TaskItem key={t.id} task={t} onEdit={mockOnEdit} onDelete={mockOnDelete} />);
    });
    expect(screen.getAllByText(task.title).length).toBe(1);
  });
});

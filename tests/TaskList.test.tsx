import { render, screen, fireEvent } from '@testing-library/react';
import TaskList from './TaskList';

// Mocking TaskItem component to avoid rendering it during tests
jest.mock('./TaskItem', () => ({ task, onEdit, onDelete }) => (
  <li data-testid={`task-item-${task.id}`}>
    {task.title}
    <button onClick={onEdit}>Edit</button>
    <button onClick={() => onDelete()}>Delete</button>
  </li>
));

describe('TaskList component', () => {
  it('renders tasks based on filterStatus', () => {
    const tasks = [
      { id: 1, title: 'Task 1', status: 'inProgress' },
      { id: 2, title: 'Task 2', status: 'completed' }
    ];
    render(<TaskList tasks={tasks} filterStatus="all" handleEdit={() => {}} handleDelete={() => {}} />);

    expect(screen.getByText('Task 1')).toBeInTheDocument();
    expect(screen.getByText('Task 2')).toBeInTheDocument();
  });

  it('filters tasks by status', () => {
    const tasks = [
      { id: 1, title: 'Task 1', status: 'inProgress' },
      { id: 2, title: 'Task 2', status: 'completed' }
    ];
    render(<TaskList tasks={tasks} filterStatus="completed" handleEdit={() => {}} handleDelete={() => {}} />);

    expect(screen.queryByText('Task 1')).not.toBeInTheDocument();
    expect(screen.getByText('Task 2')).toBeInTheDocument();
  });

  it('handles task edit', () => {
    const tasks = [{ id: 1, title: 'Task 1', status: 'inProgress' }];
    const handleEdit = jest.fn();
    render(<TaskList tasks={tasks} filterStatus="all" handleEdit={handleEdit} handleDelete={() => {}} />);

    fireEvent.click(screen.getByText('Edit'));
    expect(handleEdit).toHaveBeenCalledWith(tasks[0]);
  });

  it('handles task delete', () => {
    const tasks = [{ id: 1, title: 'Task 1', status: 'inProgress' }];
    const handleDelete = jest.fn();
    render(<TaskList tasks={tasks} filterStatus="all" handleEdit={() => {}} handleDelete={handleDelete} />);

    fireEvent.click(screen.getByText('Delete'));
    expect(handleDelete).toHaveBeenCalledWith(1);
  });
});

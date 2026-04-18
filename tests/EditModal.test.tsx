import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import EditModal from 'components/src/components/EditModal';
import { Task } from 'path-to-task-interface';

jest.mock('antd', () => ({
  Modal: ({ children }) => <div>{children}</div>,
  Input: ({ value, onChange }) => (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  ),
  DatePicker: ({ value, onChange }) => (
    <input
      type="date"
      value={value ? value.toISOString().split('T')[0] : ''}
      onChange={(e) => onChange(new Date(e.target.value))}
    />
  ),
  Button: ({ onClick, children }) => (
    <button onClick={onClick}>{children}</button>
  ),
}));

describe('EditModal', () => {
  const task = {
    id: 1,
    title: 'Sample Task',
    dueDate: new Date('2023-10-01T00:00:00Z'),
    completed: false,
  };

  it('renders the modal with default values', () => {
    render(<EditModal visible onCancel={() => {}} task={task} onEdit={() => {}} />);
    expect(screen.getByRole('textbox')).toHaveValue(task.title);
    expect(screen.getByRole('textbox', { name: /due date/i })).toHaveValue(
      task.dueDate.toISOString().split('T')[0]
    );
  });

  it('saves the task with valid title and due date', () => {
    const onEditMock = jest.fn();
    render(<EditModal visible onCancel={() => {}} task={task} onEdit={onEditMock} />);
    userEvent.type(screen.getByRole('textbox'), 'New Task');
    userEvent.type(screen.getByRole('textbox', { name: /due date/i }), '2023-10-15');
    fireEvent.click(screen.getByText('Save'));
    expect(onEditMock).toHaveBeenCalledWith({
      id: task.id,
      title: 'New Task',
      dueDate: new Date('2023-10-15T00:00:00Z'),
      completed: task.completed,
    });
  });

  it('does not save the task with empty title', () => {
    const onEditMock = jest.fn();
    render(<EditModal visible onCancel={() => {}} task={task} onEdit={onEditMock} />);
    fireEvent.click(screen.getByText('Save'));
    expect(onEditMock).not.toHaveBeenCalled();
  });

  it('does not save the task with invalid due date format', () => {
    const onEditMock = jest.fn();
    render(<EditModal visible onCancel={() => {}} task={task} onEdit={onEditMock} />);
    userEvent.type(screen.getByRole('textbox', { name: /due date/i }), 'invalid-date');
    fireEvent.click(screen.getByText('Save'));
    expect(onEditMock).not.toHaveBeenCalled();
  });

  it('cancels the modal without saving', () => {
    const onCancelMock = jest.fn();
    render(<EditModal visible onCancel={onCancelMock} task={task} onEdit={() => {}} />);
    fireEvent.click(screen.getByText('Cancel'));
    expect(onCancelMock).toHaveBeenCalled();
  });
});

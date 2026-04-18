import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AddTask from './AddTask';
import { useTaskStore } from './useTaskStore';

jest.mock('./useTaskStore', () => ({
  useTaskStore: jest.fn(() => ({ addTask: jest.fn() }))
}));

describe('AddTask Component', () => {
  it('should handle task input changes correctly', async () => {
    render(<AddTask />);
    const titleInput = screen.getByLabelText(/title/i);
    const descriptionInput = screen.getByLabelText(/description/i);

    fireEvent.change(titleInput, { target: { value: 'New Task' } });
    fireEvent.change(descriptionInput, { target: { value: 'This is a new task.' } });

    expect((useTaskStore() as any).addTask).not.toHaveBeenCalled();
  });

  it('should call addTask when form is submitted', async () => {
    render(<AddTask />);
    const titleInput = screen.getByLabelText(/title/i);
    const descriptionInput = screen.getByLabelText(/description/i);
    const submitButton = screen.getByText(/add task/i);

    fireEvent.change(titleInput, { target: { value: 'New Task' } });
    fireEvent.change(descriptionInput, { target: { value: 'This is a new task.' } });

    fireEvent.click(submitButton);

    expect((useTaskStore() as any).addTask).toHaveBeenCalledWith({
      title: 'New Task',
      description: 'This is a new task.'
    });
  });

  it('should clear input fields after submitting', async () => {
    render(<AddTask />);
    const titleInput = screen.getByLabelText(/title/i);
    const descriptionInput = screen.getByLabelText(/description/i);
    const submitButton = screen.getByText(/add task/i);

    fireEvent.change(titleInput, { target: { value: 'New Task' } });
    fireEvent.change(descriptionInput, { target: { value: 'This is a new task.' } });

    fireEvent.click(submitButton);

    expect(titleInput).toHaveValue('');
    expect(descriptionInput).toHaveValue('');
  });
});

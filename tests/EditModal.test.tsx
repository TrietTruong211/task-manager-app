import { render, screen, fireEvent } from '@testing-library/react';
import useTaskStore from './useTaskStore';

// Mock implementation of useTaskStore
const mockUseTaskStore = jest.fn();
jest.mock('./useTaskStore', () => ({
  useTaskStore: mockUseTaskStore,
}));

describe('EditModal', () => {
  let onCloseMock: jest.Mock;

  beforeEach(() => {
    onCloseMock = jest.fn();
    mockUseTaskStore.mockReturnValue({
      editTask: jest.fn(),
    });
  });

  afterEach(() => {
    onCloseMock.mockReset();
    mockUseTaskStore.mockClear();
  });

  it('renders the modal with task details', () => {
    render(<EditModal taskId="123" onClose={onCloseMock} />);
    expect(screen.getByText(/Edit Task/)).toBeInTheDocument();
    expect(screen.getByLabelText('Title')).toHaveValue('');
    expect(screen.getByLabelText('Description')).toHaveValue('');
  });

  it('updates task title and description', () => {
    render(<EditModal taskId="123" onClose={onCloseMock} />);
    fireEvent.change(screen.getByLabelText('Title'), { target: { value: 'Updated Title' } });
    fireEvent.change(screen.getByLabelText('Description'), { target: { value: 'Updated Description' } });
    expect(screen.getByLabelText('Title')).toHaveValue('Updated Title');
    expect(screen.getByLabelText('Description')).toHaveValue('Updated Description');
  });

  it('calls editTask on save and closes modal', async () => {
    render(<EditModal taskId="123" onClose={onCloseMock} />);
    fireEvent.change(screen.getByLabelText('Title'), { target: { value: 'Updated Title' } });
    fireEvent.change(screen.getByLabelText('Description'), { target: { value: 'Updated Description' } });
    fireEvent.click(screen.getByText(/Save/));
    expect(mockUseTaskStore().editTask).toHaveBeenCalledWith('123', 'Updated Title', 'Updated Description');
    expect(onCloseMock).toHaveBeenCalled();
  });

  it('handles edit task error and shows alert', async () => {
    mockUseTaskStore().editTask.mockRejectedValue(new Error('Edit failed'));
    render(<EditModal taskId="123" onClose={onCloseMock} />);
    fireEvent.change(screen.getByLabelText('Title'), { target: { value: 'Updated Title' } });
    fireEvent.click(screen.getByText(/Save/));
    await new Promise(resolve => setTimeout(resolve, 0)); // Wait for async error handling
    expect(console.error).toHaveBeenCalledWith('Failed to edit task:', new Error('Edit failed'));
    expect(screen.getByText(/An error occurred while editing the task./)).toBeInTheDocument();
  });
});

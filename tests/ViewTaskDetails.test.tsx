// src/components/ViewTaskDetails.test.tsx

import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import configureStore from 'redux-mock-store';
import useTaskStore from '../../store/taskStore';
import ViewTaskDetails from '../ViewTaskDetails';

const mockStore = configureStore([]);

describe('ViewTaskDetails', () => {
  const mockTasks = [
    { id: '1', title: 'Task 1', dueDate: '2023-10-01' },
    { id: '2', title: 'Task 2', dueDate: '2023-10-02' }
  ];

  const mockDeleteTask = jest.fn();

  const setup = (tasks = mockTasks) => {
    const store = mockStore({ tasks });
    useTaskStore.mockImplementation((state) => ({
      tasks: state.tasks,
      deleteTask: mockDeleteTask
    }));

    render(
      <Provider store={store}>
        <ViewTaskDetails />
      </Provider>
    );
  };

  it('renders task details', () => {
    setup();
    expect(screen.getByText(/task details/i)).toBeInTheDocument();
    mockTasks.forEach((task) => {
      expect(screen.getByText(task.title)).toBeInTheDocument();
    });
  });

  it('calls deleteTask when delete button is clicked', () => {
    setup();
    const deleteButton = screen.getAllByText(/delete/i)[0];
    fireEvent.click(deleteButton);
    expect(mockDeleteTask).toHaveBeenCalledWith(mockTasks[0].id);
  });

  it('does not call deleteTask if task does not exist', () => {
    mockDeleteTask.mockClear();
    useTaskStore.mockImplementation((state) => ({
      tasks: state.tasks,
      deleteTask: mockDeleteTask
    }));
    setup([{ id: '1', title: 'Existing Task', dueDate: '2023-10-01' }]);
    const deleteButton = screen.getAllByText(/delete/i)[0];
    fireEvent.click(deleteButton);
    expect(mockDeleteTask).not.toHaveBeenCalled();
  });
});

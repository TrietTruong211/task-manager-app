// __tests__/components/FilterButton.test.tsx

import { render, screen, fireEvent } from '@testing-library/react';
import FilterButton from '../src/components/FilterButton';

describe('FilterButton', () => {
  it('should handle button click for "all" status', () => {
    const mockOnChangeStatus = jest.fn();
    render(<FilterButton status="all" onChangeStatus={mockOnChangeStatus} />);

    const allButton = screen.getByLabelText('Show all tasks');
    fireEvent.click(allButton);

    expect(mockOnChangeStatus).toHaveBeenCalledWith('all');
  });

  it('should handle button click for "completed" status', () => {
    const mockOnChangeStatus = jest.fn();
    render(<FilterButton status="completed" onChangeStatus={mockOnChangeStatus} />);

    const completedButton = screen.getByLabelText('Show completed tasks');
    fireEvent.click(completedButton);

    expect(mockOnChangeStatus).toHaveBeenCalledWith('completed');
  });

  it('should handle button click for "inProgress" status', () => {
    const mockOnChangeStatus = jest.fn();
    render(<FilterButton status="inProgress" onChangeStatus={mockOnChangeStatus} />);

    const inProgressButton = screen.getByLabelText('Show in progress tasks');
    fireEvent.click(inProgressButton);

    expect(mockOnChangeStatus).toHaveBeenCalledWith('inProgress');
  });
});

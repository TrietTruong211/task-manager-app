import { render, fireEvent, screen } from '@testing-library/react';
import FilterButton from './FilterButton';

describe('FilterButton', () => {
  it('renders the filter options correctly', () => {
    render(<FilterButton filter="all" setFilter={() => {}} />);
    
    expect(screen.getByText('All')).toBeInTheDocument();
    expect(screen.getByText('Completed')).toBeInTheDocument();
    expect(screen.getByText('Pending')).toBeInTheDocument();
  });

  it('updates the filter when a different option is selected', () => {
    const mockSetFilter = jest.fn();

    render(<FilterButton filter="all" setFilter={mockSetFilter} />);
    
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'completed' } });
    
    expect(mockSetFilter).toHaveBeenCalledWith('completed');
  });

  it('displays the selected filter as the initial option', () => {
    render(<FilterButton filter="completed" setFilter={() => {}} />);
    
    const selectElement = screen.getByRole('combobox');
    expect(selectElement.value).toBe('completed');
  });
});

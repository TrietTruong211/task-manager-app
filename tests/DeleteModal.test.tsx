import { render, screen, fireEvent } from '@testing-library/react';
import DeleteModal from '../components/DeleteModal';

describe('DeleteModal', () => {
  it('renders modal when isOpen is true', () => {
    render(<DeleteModal isOpen={true} onDelete={() => {}} />);
    expect(screen.getByText('Delete')).toBeInTheDocument();
  });

  it('does not render modal when isOpen is false', () => {
    render(<DeleteModal isOpen={false} onDelete={() => {}} />);
    expect(screen.queryByText('Delete')).not.toBeInTheDocument();
  });

  it('calls onDelete function when Delete button is clicked', () => {
    const mockOnDelete = jest.fn();
    render(<DeleteModal isOpen={true} onDelete={mockOnDelete} />);
    fireEvent.click(screen.getByText('Delete'));
    expect(mockOnDelete).toHaveBeenCalled();
  });
});

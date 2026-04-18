import { render, screen, fireEvent } from '@testing-library/react';
import DeleteModal from './DeleteModal';

describe('DeleteModal', () => {
  it('renders modal with cancel and delete buttons', () => {
    const onCancel = jest.fn();
    const onDelete = jest.fn();

    render(<DeleteModal visible={true} onCancel={onCancel} onDelete={onDelete} />);

    expect(screen.getByText('Confirm Deletion')).toBeInTheDocument();
    expect(screen.getByText('Cancel')).toBeInTheDocument();
    expect(screen.getByText('Delete')).toBeInTheDocument();
  });

  it('calls onCancel when cancel button is clicked', () => {
    const onCancel = jest.fn();
    const onDelete = jest.fn();

    render(<DeleteModal visible={true} onCancel={onCancel} onDelete={onDelete} />);

    fireEvent.click(screen.getByText('Cancel'));
    expect(onCancel).toHaveBeenCalled();
  });

  it('calls onDelete when delete button is clicked', () => {
    const onCancel = jest.fn();
    const onDelete = jest.fn();

    render(<DeleteModal visible={true} onCancel={onCancel} onDelete={onDelete} />);

    fireEvent.click(screen.getByText('Delete'));
    expect(onDelete).toHaveBeenCalled();
  });

  it('closes modal when cancel button is clicked', () => {
    const onCancel = jest.fn();
    const onDelete = jest.fn();

    render(<DeleteModal visible={true} onCancel={onCancel} onDelete={onDelete} />);

    fireEvent.click(screen.getByText('Cancel'));
    expect(screen.queryByText('Confirm Deletion')).not.toBeInTheDocument();
  });

  it('does not close modal when delete button is clicked', () => {
    const onCancel = jest.fn();
    const onDelete = jest.fn();

    render(<DeleteModal visible={true} onCancel={onCancel} onDelete={onDelete} />);

    fireEvent.click(screen.getByText('Delete'));
    expect(screen.queryByText('Confirm Deletion')).toBeInTheDocument();
  });
});

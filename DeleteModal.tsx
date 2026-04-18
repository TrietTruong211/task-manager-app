import React from 'react';
import { Modal, Button } from 'antd';

interface DeleteModalProps {
  visible: boolean;
  onCancel: () => void;
  onDelete: () => void;
}

const DeleteModal: React.FC<DeleteModalProps> = ({ visible, onCancel, onDelete }) => {
  return (
    <Modal
      title="Confirm Deletion"
      visible={visible}
      onCancel={onCancel}
      footer={[
        <Button key="back" onClick={onCancel}>
          Cancel
        </Button>,
        <Button key="submit" type="primary" onClick={onDelete}>
          Delete
        </Button>,
      ]}
    >
      Are you sure you want to delete this task?
    </Modal>
  );
};

export default DeleteModal;

import React from 'react';
import { Modal, Input, DatePicker, Button } from 'antd';

interface EditTaskProps {
  visible: boolean;
  onCancel: () => void;
  task: Task | null;
  onEdit: (task: Task) => void;
}

const EditModal: React.FC<EditTaskProps> = ({ visible, onCancel, task, onEdit }) => {
  const [title, setTitle] = React.useState(task?.title || '');
  const [dueDate, setDueDate] = React.useState<Date | null>(task?.dueDate ? new Date(task.dueDate) : null);

  const handleSave = () => {
    if (title && dueDate) {
      onEdit({
        id: task!.id,
        title,
        dueDate,
        completed: task!.completed,
      });
      onCancel();
    }
  };

  return (
    <Modal
      visible={visible}
      onCancel={onCancel}
      title="Edit Task"
      footer={[
        <Button key="back" onClick={onCancel}>
          Cancel
        </Button>,
        <Button key="submit" type="primary" onClick={handleSave}>
          Save
        </Button>
      ]}
    >
      <Input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Task Title"
        style={{ marginBottom: 16 }}
      />
      <DatePicker
        selectedDate={dueDate}
        onChange={(date) => setDueDate(date ? date : null)}
        showTime
        format="YYYY-MM-DD HH:mm:ss"
        placeholder="Select Due Date"
      />
    </Modal>
  );
};

export default EditModal;

import { useState } from 'react';

type Priority = 'high' | 'medium' | 'low';

const usePriority: () => {
  priority: Priority;
  setPriority: (p: Priority) => void;
} = () => {
  const [priority, setPriority] = useState<Priority>('medium');

  return { priority, setPriority };
};

export default usePriority;

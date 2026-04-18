// components → src/components/FilterButton.tsx

import React from 'react';
import styles from './FilterButton.module.scss';

interface FilterButtonProps {
  status: string;
  onChangeStatus: (status: 'all' | 'completed' | 'inProgress') => void;
}

const FilterButton: React.FC<FilterButtonProps> = ({ status, onChangeStatus }) => {
  const handleButtonClick = (newStatus: 'all' | 'completed' | 'inProgress') => {
    onChangeStatus(newStatus);
  };

  return (
    <div className={styles.filterButtons}>
      <button
        className={`${styles.button} ${status === 'all' ? styles.active : ''}`}
        onClick={() => handleButtonClick('all')}
        aria-label="Show all tasks"
      >
        All
      </button>
      <button
        className={`${styles.button} ${status === 'completed' ? styles.active : ''}`}
        onClick={() => handleButtonClick('completed')}
        aria-label="Show completed tasks"
      >
        Completed
      </button>
      <button
        className={`${styles.button} ${status === 'inProgress' ? styles.active : ''}`}
        onClick={() => handleButtonClick('inProgress')}
        aria-label="Show in progress tasks"
      >
        In Progress
      </button>
    </div>
  );
};

export default FilterButton;

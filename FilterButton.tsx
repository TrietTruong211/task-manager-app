import React from 'react';

interface FilterButtonProps {
  filter: string;
  setFilter: (filter: string) => void;
}

const FilterButton: React.FC<FilterButtonProps> = ({ filter, setFilter }) => {
  const handleFilterChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setFilter(event.target.value);
  };

  return (
    <select value={filter} onChange={handleFilterChange}>
      <option value="all">All</option>
      <option value="completed">Completed</option>
      <option value="pending">Pending</option>
    </select>
  );
};

export default FilterButton;

import React, { useCallback } from 'react';
import { useTodos } from '../context/TodoContext';
import { TodoFilter } from '../types/todo';

const TodoFilters: React.FC = () => {
  const { filter, setFilter, todosCount, clearCompleted } = useTodos();

  // Memoized filter change handler
  const handleFilterChange = useCallback((newFilter: TodoFilter) => {
    setFilter(newFilter);
  }, [setFilter]);

  // Memoized clear completed handler
  const handleClearCompleted = useCallback(() => {
    clearCompleted();
  }, [clearCompleted]);

  // Filter button data
  const filterButtons = [
    { value: 'all' as TodoFilter, label: 'Tümü', count: todosCount.total },
    { value: 'active' as TodoFilter, label: 'Aktif', count: todosCount.active },
    { value: 'completed' as TodoFilter, label: 'Tamamlanan', count: todosCount.completed },
  ];

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
      {/* Filter buttons */}
      <div className="flex flex-wrap gap-2">
        {filterButtons.map(({ value, label, count }) => (
          <button
            key={value}
            type="button"
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
              filter === value
                ? 'bg-primary-500 text-white shadow-sm'
                : 'bg-white text-gray-600 border border-gray-200 hover:border-gray-300 hover:bg-gray-50'
            } ${count === 0 && value !== 'all' ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            onClick={() => handleFilterChange(value)}
            disabled={count === 0 && value !== 'all'}
          >
            <span>{label}</span>
            <span className="ml-1 text-xs">({count})</span>
          </button>
        ))}
      </div>

      {/* Statistics and Clear button */}
      <div className="flex items-center gap-4">
        {/* Statistics */}
        <div className="text-sm text-gray-500">
          <span className="font-medium text-gray-700">{todosCount.active}</span>
          <span className="mx-1">aktif</span>
          <span className="mx-1">·</span>
          <span className="font-medium text-gray-700">{todosCount.completed}</span>
          <span className="ml-1">tamamlandı</span>
        </div>

        {/* Clear completed button */}
        {todosCount.completed > 0 && (
          <button
            type="button"
            onClick={handleClearCompleted}
            className="px-3 py-1.5 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 hover:border-red-300 transition-all duration-200"
            aria-label={`${todosCount.completed} tamamlanmış görevi sil`}
          >
            Temizle
          </button>
        )}
      </div>
    </div>
  );
};

export default React.memo(TodoFilters); 
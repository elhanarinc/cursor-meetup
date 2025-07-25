import React, { memo, useCallback, useState } from 'react';
import { useTodoActions, useTodos } from '../context/TodoContext';
import { FilterType } from '../types/todo';

const TodoFilters = memo(function TodoFilters() {
  const { state, stats } = useTodos();
  const { setFilter, setSearchQuery, clearCompleted } = useTodoActions();
  const [searchValue, setSearchValue] = useState(state.searchQuery);

  const handleFilterChange = useCallback((filter: FilterType) => {
    setFilter(filter);
  }, [setFilter]);

  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchValue(value);
    setSearchQuery(value);
  }, [setSearchQuery]);

  const handleClearSearch = useCallback(() => {
    setSearchValue('');
    setSearchQuery('');
  }, [setSearchQuery]);

  const handleClearCompleted = useCallback(() => {
    if (window.confirm('Are you sure you want to delete all completed todos?')) {
      clearCompleted();
    }
  }, [clearCompleted]);

  const filterButtons: { filter: FilterType; label: string; count?: number }[] = [
    { filter: 'all', label: 'All', count: stats.total },
    { filter: 'active', label: 'Active', count: stats.active },
    { filter: 'completed', label: 'Completed', count: stats.completed },
  ];

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 mb-6 space-y-4">
      {/* Search */}
      <div className="relative">
        <label htmlFor="search-todos" className="sr-only">
          Search todos
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            id="search-todos"
            type="text"
            value={searchValue}
            onChange={handleSearchChange}
            placeholder="Search todos..."
            className="block w-full pl-10 pr-10 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-sm"
            aria-label="Search todos"
          />
          {searchValue && (
            <button
              onClick={handleClearSearch}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-200 rounded-r-md"
              aria-label="Clear search"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-2">
        <div className="flex rounded-lg border border-gray-300 overflow-hidden" role="tablist" aria-label="Todo filters">
          {filterButtons.map(({ filter, label, count }) => (
            <button
              key={filter}
              onClick={() => handleFilterChange(filter)}
              className={`px-4 py-2 text-sm font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-200 ${
                state.filter === filter
                  ? 'bg-blue-500 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
              role="tab"
              aria-selected={state.filter === filter}
              aria-controls="todo-list"
            >
              {label}
              <span className={`ml-1 text-xs px-1.5 py-0.5 rounded-full ${
                state.filter === filter
                  ? 'bg-blue-400 text-white'
                  : 'bg-gray-200 text-gray-600'
              }`}>
                {count}
              </span>
            </button>
          ))}
        </div>

        {/* Clear Completed Button */}
        {stats.completed > 0 && (
          <button
            onClick={handleClearCompleted}
            className="px-4 py-2 text-sm font-medium text-red-600 bg-white border border-red-300 rounded-lg hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-200 transition-colors duration-200"
            aria-label={`Clear ${stats.completed} completed todos`}
          >
            Clear Completed ({stats.completed})
          </button>
        )}
      </div>

      {/* Stats */}
      {stats.total > 0 && (
        <div className="text-xs text-gray-500 border-t pt-3 flex justify-between">
          <span>Total: {stats.total} todos</span>
          <span>
            {stats.active} active • {stats.completed} completed
          </span>
        </div>
      )}
    </div>
  );
});

export default TodoFilters; 
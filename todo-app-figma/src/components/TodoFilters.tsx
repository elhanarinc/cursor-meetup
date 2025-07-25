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
    if (window.confirm('Are you sure you want to delete all completed tasks?')) {
      clearCompleted();
    }
  }, [clearCompleted]);

  const filterButtons: { filter: FilterType; label: string; count?: number }[] = [
    { filter: 'all', label: 'All', count: stats.total },
    { filter: 'active', label: 'Active', count: stats.active },
    { filter: 'completed', label: 'Completed', count: stats.completed },
  ];

  return (
    <div className="space-y-6">
      {/* Search */}
      <div>
        <label htmlFor="search-todos" className="block text-sm font-medium text-todo-text-secondary mb-2">
          Search Tasks
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className="h-4 w-4 text-todo-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            id="search-todos"
            type="text"
            value={searchValue}
            onChange={handleSearchChange}
            placeholder="Search tasks..."
            className="block w-full pl-10 pr-10 py-3 border border-todo-border rounded-lg bg-todo-background text-todo-text placeholder-todo-text-muted focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 focus:outline-none transition-all duration-200"
            aria-label="Search tasks"
          />
          {searchValue && (
            <button
              onClick={handleClearSearch}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-todo-text-muted hover:text-todo-text-secondary focus:outline-none focus:text-todo-text-secondary transition-colors duration-200"
              aria-label="Clear search"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Filter Buttons and Actions */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-todo-text-secondary mb-3">
            Filter Tasks
          </label>
          
          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Task filters">
            {filterButtons.map(({ filter, label, count }) => (
              <button
                key={filter}
                onClick={() => handleFilterChange(filter)}
                className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 ${
                  state.filter === filter
                    ? 'bg-primary-500 text-white border-primary-500 shadow-sm'
                    : 'bg-todo-background text-todo-text-secondary border-todo-border hover:bg-gray-50 hover:border-gray-300'
                }`}
                role="tab"
                aria-selected={state.filter === filter}
                aria-controls="todo-list"
              >
                <span>{label}</span>
                <span className={`inline-flex items-center justify-center min-w-[20px] h-5 text-xs rounded-full px-1.5 ${
                  state.filter === filter
                    ? 'bg-primary-400 text-white'
                    : 'bg-gray-200 text-todo-text-muted'
                }`}>
                  {count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Clear Completed Button */}
        {stats.completed > 0 && (
          <div className="flex justify-end">
            <button
              onClick={handleClearCompleted}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-600 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 hover:border-red-300 focus:outline-none focus:ring-2 focus:ring-red-500/20 transition-all duration-200"
              aria-label={`Clear ${stats.completed} completed tasks`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              <span>Clear Completed ({stats.completed})</span>
            </button>
          </div>
        )}
      </div>

      {/* Stats Summary */}
      {stats.total > 0 && (
        <div className="bg-gray-50 rounded-lg p-4 border border-todo-border">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-4">
              <span className="text-todo-text-secondary">
                <span className="font-medium text-todo-text">{stats.total}</span> total
              </span>
              <span className="text-todo-text-secondary">
                <span className="font-medium text-primary-600">{stats.active}</span> active
              </span>
              <span className="text-todo-text-secondary">
                <span className="font-medium text-green-600">{stats.completed}</span> completed
              </span>
            </div>
            {state.searchQuery && (
              <span className="text-todo-text-muted text-xs">
                Filtered by: "{state.searchQuery}"
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
});

export default TodoFilters; 
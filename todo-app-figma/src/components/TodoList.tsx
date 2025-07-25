import { memo } from 'react';
import { useTodos } from '../context/TodoContext';
import TodoItem from './TodoItem';

const TodoList = memo(function TodoList() {
  const { filteredTodos, state } = useTodos();

  if (state.todos.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="max-w-sm mx-auto">
          <div className="w-16 h-16 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-todo-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-todo-text mb-2">No tasks yet</h3>
          <p className="text-base text-todo-text-secondary mb-4">
            Create your first task to get started with your productivity journey.
          </p>
          <div className="text-sm text-todo-text-muted">
            💡 Tip: Use the form above to add a new task
          </div>
        </div>
      </div>
    );
  }

  if (filteredTodos.length === 0) {
    const getEmptyMessage = () => {
      if (state.searchQuery) {
        return {
          title: 'No tasks found',
          description: `We couldn't find any tasks matching "${state.searchQuery}". Try adjusting your search or check a different filter.`,
          icon: (
            <svg className="w-8 h-8 text-todo-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          )
        };
      }
      switch (state.filter) {
        case 'active':
          return {
            title: 'No active tasks',
            description: 'Great job! You\'ve completed all your tasks. Add new ones or check your completed tasks.',
            icon: (
              <svg className="w-8 h-8 text-todo-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            )
          };
        case 'completed':
          return {
            title: 'No completed tasks',
            description: 'You haven\'t completed any tasks yet. Start checking off items as you finish them!',
            icon: (
              <svg className="w-8 h-8 text-todo-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
              </svg>
            )
          };
        default:
          return {
            title: 'No tasks found',
            description: 'No tasks match your current filter. Try selecting a different filter.',
            icon: (
              <svg className="w-8 h-8 text-todo-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" />
              </svg>
            )
          };
      }
    };

    const emptyState = getEmptyMessage();

    return (
      <div className="text-center py-12">
        <div className="max-w-sm mx-auto">
          <div className="w-16 h-16 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
            {emptyState.icon}
          </div>
          <h3 className="text-lg font-medium text-todo-text mb-2">
            {emptyState.title}
          </h3>
          <p className="text-base text-todo-text-secondary">
            {emptyState.description}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* List Header */}
      <div className="flex items-center justify-between py-2 border-b border-todo-border">
        <p className="text-sm font-medium text-todo-text-secondary" role="status" aria-live="polite">
          Showing {filteredTodos.length} of {state.todos.length} tasks
          {state.filter !== 'all' && (
            <span className="ml-1 text-todo-text-muted">
              ({state.filter})
            </span>
          )}
        </p>
        
        {state.searchQuery && (
          <div className="flex items-center gap-2 text-sm text-todo-text-muted">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <span>"{state.searchQuery}"</span>
          </div>
        )}
      </div>
      
      {/* Task List */}
      <ul 
        className="space-y-3" 
        role="list"
        aria-label="Task list"
      >
        {filteredTodos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </ul>
      
      {/* List Footer */}
      {filteredTodos.length > 5 && (
        <div className="text-center pt-4 border-t border-todo-border">
          <p className="text-sm text-todo-text-muted">
            {filteredTodos.length} tasks displayed
          </p>
        </div>
      )}
    </div>
  );
});

export default TodoList; 
import { memo } from 'react';
import { useTodos } from '../context/TodoContext';
import TodoItem from './TodoItem';

const TodoList = memo(function TodoList() {
  const { filteredTodos, state } = useTodos();

  if (state.todos.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-lg mb-2">
          <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
          </svg>
          No todos yet
        </div>
        <p className="text-gray-500">Add your first todo to get started!</p>
      </div>
    );
  }

  if (filteredTodos.length === 0) {
    const getEmptyMessage = () => {
      if (state.searchQuery) {
        return `No todos found for "${state.searchQuery}"`;
      }
      switch (state.filter) {
        case 'active':
          return 'No active todos';
        case 'completed':
          return 'No completed todos';
        default:
          return 'No todos found';
      }
    };

    return (
      <div className="text-center py-8">
        <div className="text-gray-400 text-lg mb-2">
          <svg className="w-12 h-12 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          {getEmptyMessage()}
        </div>
        {state.searchQuery && (
          <p className="text-gray-500 text-sm">Try adjusting your search or filter</p>
        )}
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4">
        <p className="text-sm text-gray-600" role="status" aria-live="polite">
          Showing {filteredTodos.length} of {state.todos.length} todos
          {state.filter !== 'all' && ` (${state.filter})`}
          {state.searchQuery && ` matching "${state.searchQuery}"`}
        </p>
      </div>
      
      <ul 
        className="space-y-2" 
        role="list"
        aria-label="Todo list"
      >
        {filteredTodos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </ul>
    </div>
  );
});

export default TodoList; 
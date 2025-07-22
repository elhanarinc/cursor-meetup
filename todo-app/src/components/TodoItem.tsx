import React, { useCallback, useId } from 'react';
import { useTodos } from '../context/TodoContext';
import { Todo } from '../types/todo';

interface TodoItemProps {
  todo: Todo;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo }) => {
  const { toggleTodo, deleteTodo } = useTodos();
  
  // Unique IDs for accessibility
  const checkboxId = useId();

  // Memoized toggle handler
  const handleToggle = useCallback(() => {
    toggleTodo(todo.id);
  }, [todo.id, toggleTodo]);

  // Memoized delete handler
  const handleDelete = useCallback(() => {
    deleteTodo(todo.id);
  }, [todo.id, deleteTodo]);

  return (
    <div className="border border-gray-200 rounded-lg p-2 flex items-center justify-between group hover:border-gray-300 transition-colors duration-200">
      <div className="flex items-center gap-3 flex-1">
        {/* Custom Checkbox */}
        <div className="relative">
          <input
            id={checkboxId}
            type="checkbox"
            checked={todo.completed}
            onChange={handleToggle}
            className="w-4 h-4 border border-gray-400 rounded bg-white cursor-pointer appearance-none transition-all duration-200 checked:bg-primary-500 checked:border-primary-500"
            aria-label={`${todo.text} - ${todo.completed ? 'tamamlandı' : 'tamamlanmadı'}`}
          />
          {todo.completed && (
            <svg 
              className="absolute top-0.5 left-0.5 w-3 h-3 text-white pointer-events-none"
              fill="currentColor" 
              viewBox="0 0 20 20"
            >
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          )}
        </div>

        {/* Task Text */}
        <span 
          className={`text-base flex-1 ${
            todo.completed 
              ? 'text-gray-400 line-through' 
              : 'text-black'
          }`}
        >
          {todo.text}
        </span>
      </div>

      {/* Delete Button */}
      <button
        type="button"
        onClick={handleDelete}
        className="w-4 h-4 text-gray-400 hover:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center"
        aria-label={`"${todo.text}" görevini sil`}
        title="Görevi sil"
      >
        <svg className="w-3.5 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" clipRule="evenodd" />
          <path fillRule="evenodd" d="M4 5a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM6 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" />
        </svg>
      </button>
    </div>
  );
};

// Memo ile performance optimizasyonu
export default React.memo(TodoItem, (prevProps, nextProps) => {
  // Only re-render if todo properties change
  return (
    prevProps.todo.id === nextProps.todo.id &&
    prevProps.todo.text === nextProps.todo.text &&
    prevProps.todo.completed === nextProps.todo.completed &&
    prevProps.todo.createdAt.getTime() === nextProps.todo.createdAt.getTime()
  );
}); 
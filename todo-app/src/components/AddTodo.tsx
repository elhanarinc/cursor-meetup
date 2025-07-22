import React, { useCallback, useId, useState } from 'react';
import { useTodos } from '../context/TodoContext';

const AddTodo: React.FC = () => {
  const [inputValue, setInputValue] = useState('');
  const { addTodo } = useTodos();
  
  // Unique ID for accessibility
  const inputId = useId();

  // Memoized input change handler
  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  }, []);

  // Memoized form submit handler
  const handleSubmit = useCallback((e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (inputValue.trim()) {
      addTodo(inputValue);
      setInputValue('');
    }
  }, [inputValue, addTodo]);

  // Memoized add task button handler
  const handleAddTask = useCallback(() => {
    if (inputValue.trim()) {
      addTodo(inputValue);
      setInputValue('');
    }
  }, [inputValue, addTodo]);

  return (
    <div className="space-y-4">
      {/* Input Field (like task 1 in Figma) */}
      <div className="border border-gray-200 rounded-lg p-2">
        <form onSubmit={handleSubmit}>
          <input
            id={inputId}
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            placeholder="task 1"
            className="w-full text-base text-gray-600 bg-transparent border-none outline-none"
            aria-label="Yeni görev ekle"
            autoComplete="off"
            maxLength={500}
          />
        </form>
      </div>

      {/* Add Task Button */}
      <button
        type="button"
        onClick={handleAddTask}
        disabled={!inputValue.trim()}
        className="w-full bg-primary-500 text-white rounded-lg px-4 py-2.5 flex items-center justify-center gap-2 hover:bg-primary-600 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-all duration-200 font-normal disabled:opacity-50 disabled:cursor-not-allowed"
        aria-label="Görevi ekle"
      >
        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
        </svg>
        Add Task
      </button>
    </div>
  );
};

export default React.memo(AddTodo); 
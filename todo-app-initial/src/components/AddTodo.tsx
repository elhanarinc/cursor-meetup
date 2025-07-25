import React, { useCallback, useState } from 'react';
import { useTodoActions } from '../context/TodoContext';

export default function AddTodo() {
  const [text, setText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { addTodo } = useTodoActions();

  const handleSubmit = useCallback(async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!text.trim() || isSubmitting) return;
    
    setIsSubmitting(true);
    
    try {
      addTodo(text);
      setText('');
    } catch (error) {
      console.error('Failed to add todo:', error);
    } finally {
      setIsSubmitting(false);
    }
  }, [text, addTodo, isSubmitting]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
  }, []);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e as any);
    }
  }, [handleSubmit]);

  return (
    <form 
      onSubmit={handleSubmit}
      className="mb-6"
      role="form"
      aria-label="Add new todo"
    >
      <div className="flex gap-2">
        <div className="flex-1">
          <label htmlFor="todo-input" className="sr-only">
            Todo text
          </label>
          <input
            id="todo-input"
            type="text"
            value={text}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder="What needs to be done?"
            className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={isSubmitting}
            maxLength={500}
            autoComplete="off"
            spellCheck="true"
            aria-describedby="todo-input-help"
          />
          <div id="todo-input-help" className="sr-only">
            Enter a new todo item and press Enter or click Add to save it
          </div>
        </div>
        
        <button
          type="submit"
          disabled={!text.trim() || isSubmitting}
          className="px-6 py-3 bg-blue-500 text-white font-medium rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 min-w-[80px]"
          aria-label={isSubmitting ? 'Adding todo...' : 'Add todo'}
        >
          {isSubmitting ? (
            <div className="flex items-center justify-center">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            'Add'
          )}
        </button>
      </div>
      
      {text.length > 450 && (
        <p className="mt-2 text-sm text-amber-600" role="status">
          {500 - text.length} characters remaining
        </p>
      )}
    </form>
  );
} 
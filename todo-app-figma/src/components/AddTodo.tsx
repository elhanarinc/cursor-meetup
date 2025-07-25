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
      className="space-y-4"
      role="form"
      aria-label="Add new todo"
    >
      {/* Input Field */}
      <div>
        <label htmlFor="todo-input" className="sr-only">
          Task description
        </label>
        <input
          id="todo-input"
          type="text"
          value={text}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder="What needs to be done?"
          className="w-full px-4 py-3 text-base border border-todo-border rounded-lg bg-todo-background text-todo-text placeholder-todo-text-muted focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 focus:outline-none transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={isSubmitting}
          maxLength={500}
          autoComplete="off"
          spellCheck="true"
          aria-describedby="todo-input-help"
        />
        <div id="todo-input-help" className="sr-only">
          Enter a new task and press Enter or click Add Task to save it
        </div>
      </div>
      
      {/* Add Task Button */}
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={!text.trim() || isSubmitting}
          className="inline-flex items-center gap-2 px-6 py-3 bg-primary-500 text-white font-medium text-base rounded-lg hover:bg-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 min-w-[120px] justify-center"
          aria-label={isSubmitting ? 'Adding task...' : 'Add task'}
        >
          {isSubmitting ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Adding...</span>
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
              <span>Add Task</span>
            </>
          )}
        </button>
      </div>
      
      {/* Character Count Warning */}
      {text.length > 450 && (
        <div className="flex items-center gap-2 text-sm text-accent-600 bg-accent-50 px-3 py-2 rounded-md" role="status">
          <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          <span>{500 - text.length} characters remaining</span>
        </div>
      )}
    </form>
  );
} 
import React, { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react';
import { FilterType, Todo, TodoAction, TodoContextType, TodoState } from '../types/todo';

// Create contexts
const TodoContext = createContext<TodoContextType | null>(null);

// Initial state
const initialState: TodoState = {
  todos: [],
  filter: 'all',
  searchQuery: '',
};

// Utility functions
const generateId = (): string => {
  return `todo_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

const saveToLocalStorage = (todos: Todo[]): void => {
  try {
    localStorage.setItem('todos', JSON.stringify(todos));
  } catch (error) {
    console.error('Failed to save todos to localStorage:', error);
  }
};

const loadFromLocalStorage = (): Todo[] => {
  try {
    const stored = localStorage.getItem('todos');
    if (stored) {
      const parsed = JSON.parse(stored);
      // Convert date strings back to Date objects
      return parsed.map((todo: any) => ({
        ...todo,
        createdAt: new Date(todo.createdAt),
        updatedAt: new Date(todo.updatedAt),
      }));
    }
  } catch (error) {
    console.error('Failed to load todos from localStorage:', error);
  }
  return [];
};

// Reducer function
function todoReducer(state: TodoState, action: TodoAction): TodoState {
  switch (action.type) {
    case 'ADD_TODO': {
      const newTodo: Todo = {
        id: generateId(),
        text: action.payload.text.trim(),
        completed: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      
      const newTodos = [...state.todos, newTodo];
      saveToLocalStorage(newTodos);
      
      return {
        ...state,
        todos: newTodos,
      };
    }
    
    case 'TOGGLE_TODO': {
      const newTodos = state.todos.map(todo =>
        todo.id === action.payload.id
          ? { ...todo, completed: !todo.completed, updatedAt: new Date() }
          : todo
      );
      
      saveToLocalStorage(newTodos);
      
      return {
        ...state,
        todos: newTodos,
      };
    }
    
    case 'DELETE_TODO': {
      const newTodos = state.todos.filter(todo => todo.id !== action.payload.id);
      saveToLocalStorage(newTodos);
      
      return {
        ...state,
        todos: newTodos,
      };
    }
    
    case 'EDIT_TODO': {
      const newTodos = state.todos.map(todo =>
        todo.id === action.payload.id
          ? { ...todo, text: action.payload.text.trim(), updatedAt: new Date() }
          : todo
      );
      
      saveToLocalStorage(newTodos);
      
      return {
        ...state,
        todos: newTodos,
      };
    }
    
    case 'SET_FILTER': {
      return {
        ...state,
        filter: action.payload.filter,
      };
    }
    
    case 'SET_SEARCH_QUERY': {
      return {
        ...state,
        searchQuery: action.payload.query,
      };
    }
    
    case 'CLEAR_COMPLETED': {
      const newTodos = state.todos.filter(todo => !todo.completed);
      saveToLocalStorage(newTodos);
      
      return {
        ...state,
        todos: newTodos,
      };
    }
    
    case 'LOAD_TODOS': {
      return {
        ...state,
        todos: action.payload.todos,
      };
    }
    
    default:
      throw new Error(`Unknown action type: ${(action as any).type}`);
  }
}

// Provider component
export function TodoProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(todoReducer, initialState);
  
  // Load todos from localStorage on mount
  useEffect(() => {
    const savedTodos = loadFromLocalStorage();
    if (savedTodos.length > 0) {
      dispatch({ type: 'LOAD_TODOS', payload: { todos: savedTodos } });
    }
  }, []);
  
  // Memoized filtered todos based on filter and search query
  const filteredTodos = useMemo(() => {
    let filtered = state.todos;
    
    // Apply filter
    switch (state.filter) {
      case 'active':
        filtered = filtered.filter(todo => !todo.completed);
        break;
      case 'completed':
        filtered = filtered.filter(todo => todo.completed);
        break;
      default:
        // 'all' - no filtering
        break;
    }
    
    // Apply search query
    if (state.searchQuery.trim()) {
      const query = state.searchQuery.toLowerCase().trim();
      filtered = filtered.filter(todo =>
        todo.text.toLowerCase().includes(query)
      );
    }
    
    // Sort by creation date (newest first)
    return filtered.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }, [state.todos, state.filter, state.searchQuery]);
  
  // Memoized stats
  const stats = useMemo(() => {
    const total = state.todos.length;
    const completed = state.todos.filter(todo => todo.completed).length;
    const active = total - completed;
    
    return { total, active, completed };
  }, [state.todos]);
  
  // Memoized context value
  const contextValue = useMemo(() => ({
    state,
    dispatch,
    filteredTodos,
    stats,
  }), [state, filteredTodos, stats]);
  
  return (
    <TodoContext.Provider value={contextValue}>
      {children}
    </TodoContext.Provider>
  );
}

// Custom hook to use the Todo context
export function useTodos(): TodoContextType {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error('useTodos must be used within a TodoProvider');
  }
  return context;
}

// Custom hook for dispatching actions with performance optimization
export function useTodoActions() {
  const { dispatch } = useTodos();
  
  const addTodo = useCallback((text: string) => {
    if (text.trim()) {
      dispatch({ type: 'ADD_TODO', payload: { text } });
    }
  }, [dispatch]);
  
  const toggleTodo = useCallback((id: string) => {
    dispatch({ type: 'TOGGLE_TODO', payload: { id } });
  }, [dispatch]);
  
  const deleteTodo = useCallback((id: string) => {
    dispatch({ type: 'DELETE_TODO', payload: { id } });
  }, [dispatch]);
  
  const editTodo = useCallback((id: string, text: string) => {
    if (text.trim()) {
      dispatch({ type: 'EDIT_TODO', payload: { id, text } });
    }
  }, [dispatch]);
  
  const setFilter = useCallback((filter: FilterType) => {
    dispatch({ type: 'SET_FILTER', payload: { filter } });
  }, [dispatch]);
  
  const setSearchQuery = useCallback((query: string) => {
    dispatch({ type: 'SET_SEARCH_QUERY', payload: { query } });
  }, [dispatch]);
  
  const clearCompleted = useCallback(() => {
    dispatch({ type: 'CLEAR_COMPLETED' });
  }, [dispatch]);
  
  return {
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    setFilter,
    setSearchQuery,
    clearCompleted,
  };
} 
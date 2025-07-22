export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
}

export interface TodoState {
  todos: Todo[];
  filter: TodoFilter;
}

export type TodoFilter = 'all' | 'active' | 'completed';

export interface TodoContextValue {
  todos: Todo[];
  filter: TodoFilter;
  addTodo: (text: string) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  setFilter: (filter: TodoFilter) => void;
  clearCompleted: () => void;
  filteredTodos: Todo[];
  todosCount: {
    total: number;
    active: number;
    completed: number;
  };
} 
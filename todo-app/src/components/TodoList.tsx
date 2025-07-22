import React, { useMemo } from 'react';
import { useTodos } from '../context/TodoContext';
import TodoItem from './TodoItem';

const TodoList: React.FC = () => {
  const { filteredTodos, filter } = useTodos();

  // Memoized empty state message
  const emptyStateMessage = useMemo(() => {
    switch (filter) {
      case 'active':
        return 'Harika! Tüm görevlerinizi tamamladınız.';
      case 'completed':
        return 'Henüz tamamlanmış görev yok.';
      default:
        return 'Henüz görev eklenmemiş.';
    }
  }, [filter]);

  if (filteredTodos.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <p>{emptyStateMessage}</p>
      </div>
    );
  }

  return (
    <div className="space-y-2" role="list" aria-label={`${filteredTodos.length} görev`}>
      {filteredTodos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
};

export default React.memo(TodoList); 
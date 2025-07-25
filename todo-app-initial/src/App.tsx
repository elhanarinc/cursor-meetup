import AddTodo from './components/AddTodo';
import TodoFilters from './components/TodoFilters';
import TodoList from './components/TodoList';
import { TodoProvider } from './context/TodoContext';

function App() {
  return (
    <TodoProvider>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          {/* Header */}
          <header className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">
              Todo App
            </h1>
            <p className="text-lg text-gray-600">
              Stay organized and productive
            </p>
          </header>

          {/* Main Content */}
          <main className="space-y-6">
            {/* Add Todo Form */}
            <section aria-label="Add new todo">
              <AddTodo />
            </section>

            {/* Filters and Search */}
            <section aria-label="Filter and search todos">
              <TodoFilters />
            </section>

            {/* Todo List */}
            <section aria-label="Todo list" id="todo-list">
              <TodoList />
            </section>
          </main>

          {/* Footer */}
          <footer className="mt-12 text-center text-gray-500 text-sm">
            <p>
              Built with React, TypeScript, and Tailwind CSS
            </p>
            <p className="mt-1">
              Features: Context API, useReducer, Local Storage, Accessibility
            </p>
          </footer>
        </div>
      </div>
    </TodoProvider>
  );
}

export default App;

import AddTodo from './components/AddTodo';
import TodoFilters from './components/TodoFilters';
import TodoList from './components/TodoList';
import { TodoProvider } from './context/TodoContext';

function App() {
  return (
    <TodoProvider>
      <div className="min-h-screen bg-todo-surface">
        <div className="container mx-auto px-6 py-8 max-w-todo">
          {/* Header */}
          <header className="text-center mb-10">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <h1 className="text-2xl font-bold text-todo-text">
                Task List Demo
              </h1>
            </div>
            <p className="text-base text-todo-text-secondary">
              Stay organized and productive with your tasks
            </p>
          </header>

          {/* Main Content Card */}
          <main className="bg-todo-background rounded-lg shadow-card border border-todo-border overflow-hidden">
            {/* Add Todo Section */}
            <section className="p-6 border-b border-todo-border" aria-label="Add new todo">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-4 h-4 bg-todo-text-muted rounded-sm flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                  </svg>
                </div>
                <h2 className="text-base font-normal text-todo-text-secondary">Add New Task</h2>
              </div>
              <AddTodo />
            </section>

            {/* Filters Section */}
            <section className="p-6 border-b border-todo-border" aria-label="Filter and search todos">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-4 h-4 bg-todo-text-muted rounded-sm flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L12 11.414V15a1 1 0 01-.293.707l-2 2A1 1 0 018 17v-5.586L3.293 6.707A1 1 0 013 6V3z" clipRule="evenodd" />
                  </svg>
                </div>
                <h2 className="text-base font-normal text-todo-text-secondary">Filter & Search</h2>
              </div>
              <TodoFilters />
            </section>

            {/* Todo List Section */}
            <section className="p-6" aria-label="Todo list" id="todo-list">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-4 h-4 bg-todo-text-muted rounded-sm flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                  </svg>
                </div>
                <h2 className="text-base font-normal text-todo-text-secondary">Tasks</h2>
              </div>
              <TodoList />
            </section>
          </main>

          {/* Footer */}
          <footer className="mt-8 text-center">
            <p className="text-sm text-todo-text-muted">
              Built with React, TypeScript, and Tailwind CSS
            </p>
            <p className="text-xs text-todo-text-muted mt-1">
              Design system based on Figma components
            </p>
          </footer>
        </div>
      </div>
    </TodoProvider>
  );
}

export default App;

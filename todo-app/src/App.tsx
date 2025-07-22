import React from 'react';
import AddTodo from './components/AddTodo';
import TodoFilters from './components/TodoFilters';
import TodoList from './components/TodoList';
import { TodoProvider } from './context/TodoContext';

const App: React.FC = () => {
  return (
    <TodoProvider>
      <div className="min-h-screen bg-gray-100 p-4 md:p-10">
        <div className="max-w-5xl mx-auto">
          {/* Main Container */}
          <div className="bg-white rounded-lg shadow-card border border-gray-200 p-6">
            {/* Header */}
            <header className="mb-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-5 h-5 bg-primary-500 rounded flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <h1 className="text-xl font-bold text-black">
                  Task List Demo
                </h1>
              </div>
            </header>

            {/* Components Section */}
            <section className="mb-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-4 h-4 bg-gray-400 rounded flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h2 className="text-base text-gray-600 font-normal">
                  Components
                </h2>
              </div>

              {/* Add Todo Component */}
              <div className="mb-6">
                <AddTodo />
              </div>

              {/* Todo List */}
              <div className="mb-6">
                <TodoList />
              </div>

              {/* Filters */}
              <div className="mb-6">
                <TodoFilters />
              </div>
            </section>
          </div>
        </div>
      </div>
    </TodoProvider>
  );
};

export default App;

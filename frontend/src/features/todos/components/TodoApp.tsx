import React from 'react';
import { TodoForm } from './TodoForm';
import { TodoList } from './TodoList';
import { useTodos } from '../hooks/useTodos';

export const TodoApp: React.FC = () => {
  const { todos, loading, error, create, complete, remove } = useTodos();

  return (
    <div className="app-root">
      <div className="container">
        <header className="site-header">
          <h1 className="site-title">Task Manager</h1>
          <p className="site-sub">Simple tasks manager — glass look, responsive</p>
        </header>

        <section className="stack">
          <div className="glass">
            <TodoForm onCreate={create} loading={loading} />
          </div>

          <div className="glass">
            {error ? <div className="error">{error}</div> : null}
            <TodoList todos={todos} onComplete={complete} onDelete={remove} />
          </div>
        </section>
      </div>
    </div>
  );
};

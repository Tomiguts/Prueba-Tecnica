import React from 'react';
import { Todo } from '../types/todo';
import { TodoItem } from './TodoItem';

type Props = {
  todos: Todo[];
  onComplete: (id: string) => void;
  onDelete: (id: string) => void;
};

export const TodoList: React.FC<Props> = ({ todos, onComplete, onDelete }) => {
  if (todos.length === 0) {
    return <div className="text-center text-gray-400 py-8">No tasks yet</div>;
  }

  return (
    <div className="todo-list">
      {todos.map(t => (
        <TodoItem key={t.id} todo={t} onComplete={onComplete} onDelete={onDelete} />
      ))}
    </div>
  );
};

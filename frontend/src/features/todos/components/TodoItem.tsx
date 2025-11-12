import React from 'react';
import { Todo } from '../types/todo';

type Props = {
  todo: Todo;
  onComplete: (id: string) => void;
  onDelete: (id: string) => void;
};

export const TodoItem: React.FC<Props> = ({ todo, onComplete, onDelete }) => {
  return (
    <div className="todo-item">
      <div>
        <div className="title-row">
          <h3 className={`title ${todo.completed ? 'done' : ''}`}>{todo.title}</h3>
          <span className="badge">{todo.priority}</span>
        </div>
        {todo.description ? <p className="desc">{todo.description}</p> : null}
        <div className="meta">{new Date(todo.createdAt).toLocaleString()}</div>
      </div>
      <div className="actions">
        {!todo.completed && (
          <button onClick={() => onComplete(todo.id)} className="btn btn-success">Complete</button>
        )}
        <button onClick={() => onDelete(todo.id)} className="btn btn-danger">Delete</button>
      </div>
    </div>
  );
};

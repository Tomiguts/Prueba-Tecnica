import React, { useState } from 'react';
import { Priority } from '../types/todo';

type Props = {
  onCreate: (payload: { title: string; priority?: Priority; description?: string }) => void;
  loading?: boolean;
};

export const TodoForm: React.FC<Props> = ({ onCreate, loading }) => {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Priority>('MEDIUM');
  const [description, setDescription] = useState('');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onCreate({ title: title.trim(), priority, description: description.trim() || undefined });
    setTitle('');
    setDescription('');
    setPriority('MEDIUM');
  };

  return (
    <form onSubmit={submit} className="todo-form">
      <div className="row">
        <input
          className="input"
          placeholder="Nueva tarea..."
          value={title}
          onChange={e => setTitle(e.target.value)}
          aria-label="title"
        />

        <select className="select" value={priority} onChange={e => setPriority(e.target.value as Priority)}>
          <option value="LOW">LOW</option>
          <option value="MEDIUM">MEDIUM</option>
          <option value="HIGH">HIGH</option>
        </select>

        <button type="submit" disabled={loading} className="btn btn-primary">
          Add
        </button>
      </div>

      <textarea
        className="textarea"
        placeholder="Descripción (opcional)"
        value={description}
        onChange={e => setDescription(e.target.value)}
        rows={2}
      />
    </form>
  );
};

import { useEffect, useState, useCallback } from 'react';
import { Todo } from '../types/todo';
import { todoService } from '../services/todoService';

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await todoService.getTasks();
      setTodos(data);
    } catch (e: any) {
      setError(e?.message || 'Error fetching tasks');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetch();
  }, [fetch]);

  const create = async (payload: { title: string; priority?: string; description?: string }) => {
    setLoading(true);
    try {
      const t = await todoService.createTask(payload);
      setTodos(prev => [t, ...prev]);
    } catch (e: any) {
      setError(e?.message || 'Error creating task');
    } finally {
      setLoading(false);
    }
  };

  const complete = async (id: string) => {
    setLoading(true);
    try {
      const updated = await todoService.completeTask(id);
      setTodos(prev => prev.map(t => (t.id === id ? updated : t)));
    } catch (e: any) {
      setError(e?.message || 'Error completing task');
    } finally {
      setLoading(false);
    }
  };

  const remove = async (id: string) => {
    setLoading(true);
    try {
      await todoService.deleteTask(id);
      setTodos(prev => prev.filter(t => t.id !== id));
    } catch (e: any) {
      setError(e?.message || 'Error deleting task');
    } finally {
      setLoading(false);
    }
  };

  return { todos, loading, error, fetch, create, complete, remove } as const;
}

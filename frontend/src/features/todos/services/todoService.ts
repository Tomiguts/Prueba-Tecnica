import api from '../../../services/api';
import { Todo } from '../types/todo';

const BASE = '/tasks';

export const todoService = {
  async getTasks(): Promise<Todo[]> {
    const resp = await api.get(BASE);
    return resp.data;
  },
  async createTask(payload: { title: string; priority?: string; description?: string }): Promise<Todo> {
    const resp = await api.post(BASE, payload);
    return resp.data;
  },
  async completeTask(id: string): Promise<Todo> {
    const resp = await api.put(`${BASE}/${id}/complete`);
    return resp.data;
  },
  async deleteTask(id: string): Promise<void> {
    await api.delete(`${BASE}/${id}`);
  },
};

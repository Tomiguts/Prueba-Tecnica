import { Injectable } from '@nestjs/common';
import { Todo } from '../entities/todo.entity';

@Injectable()
export class TodoRepository {
  private todos: Map<string, Todo> = new Map();

  /**
   * Crear un nuevo TODO
   */
  create(todo: Todo): Todo {
    this.todos.set(todo.id, todo);
    return todo;
  }

  /**
   * Obtener todos los TODOs
   */
  findAll(): Todo[] {
    return Array.from(this.todos.values());
  }

  /**
   * Buscar TODO por ID
   */
  findById(id: string): Todo | undefined {
    return this.todos.get(id);
  }

  /**
   * Actualizar TODO existente
   */
  update(id: string, todo: Todo): Todo | undefined {
    if (!this.todos.has(id)) {
      return undefined;
    }
    this.todos.set(id, todo);
    return todo;
  }

  /**
   * Eliminar TODO por ID
   */
  delete(id: string): boolean {
    return this.todos.delete(id);
  }

  /**
   * Verificar si existe un TODO
   */
  exists(id: string): boolean {
    return this.todos.has(id);
  }

  /**
   * Contar TODOs
   */
  count(): number {
    return this.todos.size;
  }

  /**
   * Limpiar todos los TODOs (útil para testing)
   */
  clear(): void {
    this.todos.clear();
  }

  /**
   * Buscar TODOs por completed status
   */
  findByCompleted(completed: boolean): Todo[] {
    return this.findAll().filter(todo => todo.completed === completed);
  }

  /**
   * Buscar TODOs por priority
   */
  findByPriority(priority: string): Todo[] {
    return this.findAll().filter(todo => todo.priority === priority);
  }
}

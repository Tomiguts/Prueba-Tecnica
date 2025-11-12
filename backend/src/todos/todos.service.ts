import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { Todo, Priority } from './entities/todo.entity';
import { TodoRepository } from './repositories/todo.repository';

@Injectable()
export class TodosService {
  constructor(private readonly todoRepository: TodoRepository) {}

  create(createTodoDto: CreateTodoDto): Todo {
    const todo = new Todo({
      title: createTodoDto.title,
      description: createTodoDto.description,
      priority: createTodoDto.priority || Priority.MEDIUM,
    });

    return this.todoRepository.create(todo);
  }

  findAll(): Todo[] {
    return this.todoRepository.findAll();
  }

  findOne(id: string): Todo {
    const todo = this.todoRepository.findById(id);
    if (!todo) {
      throw new NotFoundException(`Todo with ID "${id}" not found`);
    }
    return todo;
  }

  update(id: string, updateTodoDto: UpdateTodoDto): Todo {
    const existingTodo = this.findOne(id);
    existingTodo.update(updateTodoDto as Partial<Todo>);
    const updated = this.todoRepository.update(id, existingTodo);
    if (!updated) {
      throw new NotFoundException(`Todo with ID "${id}" not found`);
    }
    return updated;
  }

  remove(id: string): void {
    const exists = this.todoRepository.exists(id);
    if (!exists) {
      throw new NotFoundException(`Todo with ID "${id}" not found`);
    }
    this.todoRepository.delete(id);
  }

  getStats() {
    const all = this.todoRepository.findAll();
    return {
      total: all.length,
      completed: all.filter(t => t.completed).length,
      pending: all.filter(t => !t.completed).length,
      byPriority: {
        high: all.filter(t => t.priority === Priority.HIGH).length,
        medium: all.filter(t => t.priority === Priority.MEDIUM).length,
        low: all.filter(t => t.priority === Priority.LOW).length,
      },
    };
  }

  toggleComplete(id: string): Todo {
    const todo = this.findOne(id);
    todo.completed = true;
    todo.updatedAt = new Date();
    return this.todoRepository.update(id, todo)!;
  }
}

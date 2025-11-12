# 🏗️ NestJS - Arquitectura en N-Capas (Guía para Agente IA)

> **INSTRUCCIONES CRÍTICAS PARA EL AGENTE IA**

## 🎯 REGLAS OBLIGATORIAS

### ⚠️ REGLAS DE CUMPLIMIENTO ESTRICTO

1. **NUNCA saltar pasos** - Seguir la secuencia exacta numerada
2. **NUNCA omitir código** - Implementar TODO el código mostrado
3. **NUNCA usar placeholders** - Todo el código debe ser funcional y completo
4. **SIEMPRE generar código completo** - No comentarios tipo "// resto del código aquí"
5. **SIEMPRE validar** después de cada paso crítico
6. **USAR base de datos en memoria** - NO usar PostgreSQL, MySQL u otra BD externa
7. **SEGUIR convenciones NestJS** - Nomenclatura y estructura oficial
8. **GENERAR todos los archivos** mencionados sin excepción
9. **IMPLEMENTAR todas las capas** en el orden especificado
10. **VALIDAR funcionamiento** antes de continuar al siguiente paso

---

## 📐 ARQUITECTURA EN N-CAPAS

```
┌─────────────────────────────────────┐
│   CAPA DE PRESENTACIÓN              │
│   (Controllers - HTTP Handlers)     │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│   CAPA DE APLICACIÓN                │
│   (Services - Lógica de Negocio)    │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│   CAPA DE DOMINIO                   │
│   (Entities - DTOs)                 │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│   CAPA DE PERSISTENCIA              │
│   (Repository - In-Memory DB)       │
└─────────────────────────────────────┘
```

### Responsabilidades de Cada Capa:

1. **Controller (Presentación)**: Maneja peticiones HTTP, valida entrada, retorna respuestas
2. **Service (Aplicación)**: Contiene lógica de negocio, orquesta operaciones
3. **Entity (Dominio)**: Define estructura de datos del dominio
4. **Repository (Persistencia)**: Abstrae acceso a datos, implementa CRUD
5. **DTO (Data Transfer Objects)**: Define contratos de entrada/salida

---

## 📋 PASO 1: SETUP INICIAL DEL PROYECTO

### 1.1 Instalar NestJS CLI

```bash
npm install -g @nestjs/cli
```

### 1.2 Crear Proyecto

```bash
nest new project-name
cd project-name
```

**Seleccionar:** npm

### 1.3 Instalar Dependencias Requeridas

```bash
npm install class-validator class-transformer
npm install uuid
npm install --save-dev @types/uuid
```

### 1.4 Verificación del Paso 1

```bash
npm run start:dev
```

**Resultado esperado:** Servidor corriendo en http://localhost:3000

---

## 📋 PASO 2: GENERAR MÓDULO Y ESTRUCTURA

### 2.1 Generar Módulo de Recursos (ejemplo: todos)

```bash
nest g module todos
nest g controller todos --no-spec
nest g service todos --no-spec
```

### 2.2 Crear Estructura de Carpetas Manualmente

```bash
# Desde la raíz del proyecto
mkdir -p src/todos/entities
mkdir -p src/todos/dto
mkdir -p src/todos/repositories
```

### Estructura Final Esperada:

```
src/
├── todos/
│   ├── dto/
│   │   ├── create-todo.dto.ts
│   │   └── update-todo.dto.ts
│   ├── entities/
│   │   └── todo.entity.ts
│   ├── repositories/
│   │   └── todo.repository.ts
│   ├── todos.controller.ts
│   ├── todos.service.ts
│   └── todos.module.ts
├── app.controller.ts
├── app.module.ts
├── app.service.ts
└── main.ts
```

---

## 📋 PASO 3: CAPA DE DOMINIO (ENTITY)

### 3.1 Crear Entity: `src/todos/entities/todo.entity.ts`

**REGLA:** La entidad representa el modelo de dominio puro, sin dependencias externas.

```typescript
export enum Priority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
}

export class Todo {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: Priority;
  createdAt: Date;
  updatedAt: Date;

  constructor(partial: Partial<Todo>) {
    Object.assign(this, partial);
    this.id = partial.id || this.generateId();
    this.completed = partial.completed ?? false;
    this.priority = partial.priority || Priority.MEDIUM;
    this.createdAt = partial.createdAt || new Date();
    this.updatedAt = partial.updatedAt || new Date();
  }

  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  update(data: Partial<Todo>): void {
    Object.assign(this, data);
    this.updatedAt = new Date();
  }
}
```

**Validación:** El archivo debe exportar la clase `Todo` y el enum `Priority`.

---

## 📋 PASO 4: CAPA DE DTOs

### 4.1 Crear DTO de Creación: `src/todos/dto/create-todo.dto.ts`

**REGLA:** Los DTOs definen y validan la estructura de datos de entrada.

```typescript
import { 
  IsString, 
  IsOptional, 
  IsEnum, 
  IsNotEmpty, 
  MaxLength,
  MinLength 
} from 'class-validator';
import { Priority } from '../entities/todo.entity';

export class CreateTodoDto {
  @IsString()
  @IsNotEmpty({ message: 'Title is required' })
  @MinLength(3, { message: 'Title must be at least 3 characters' })
  @MaxLength(100, { message: 'Title must not exceed 100 characters' })
  title: string;

  @IsString()
  @IsOptional()
  @MaxLength(500, { message: 'Description must not exceed 500 characters' })
  description?: string;

  @IsEnum(Priority, { message: 'Priority must be LOW, MEDIUM, or HIGH' })
  @IsOptional()
  priority?: Priority;
}
```

### 4.2 Crear DTO de Actualización: `src/todos/dto/update-todo.dto.ts`

```typescript
import { IsString, IsOptional, IsEnum, IsBoolean, MaxLength, MinLength } from 'class-validator';
import { Priority } from '../entities/todo.entity';

export class UpdateTodoDto {
  @IsString()
  @IsOptional()
  @MinLength(3, { message: 'Title must be at least 3 characters' })
  @MaxLength(100, { message: 'Title must not exceed 100 characters' })
  title?: string;

  @IsString()
  @IsOptional()
  @MaxLength(500, { message: 'Description must not exceed 500 characters' })
  description?: string;

  @IsBoolean()
  @IsOptional()
  completed?: boolean;

  @IsEnum(Priority, { message: 'Priority must be LOW, MEDIUM, or HIGH' })
  @IsOptional()
  priority?: Priority;
}
```

**Validación:** Ambos DTOs deben tener decoradores de validación completos.

---

## 📋 PASO 5: CAPA DE PERSISTENCIA (REPOSITORY)

### 5.1 Crear Repository: `src/todos/repositories/todo.repository.ts`

**REGLA CRÍTICA:** 
- Usar Map<string, Todo> para almacenamiento en memoria
- Implementar TODOS los métodos CRUD
- NO usar ninguna base de datos externa
- El repositorio es un servicio inyectable

```typescript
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
```

**Validación:** El repository debe:
- Usar Map para almacenamiento
- Tener decorador @Injectable()
- Implementar todos los métodos CRUD
- NO tener dependencias externas de BD

---

## 📋 PASO 6: CAPA DE SERVICIO (BUSINESS LOGIC)

### 6.1 Crear Service: `src/todos/todos.service.ts`

**REGLA:** El servicio contiene toda la lógica de negocio y usa el repository.

```typescript
import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { Todo, Priority } from './entities/todo.entity';
import { TodoRepository } from './repositories/todo.repository';

@Injectable()
export class TodosService {
  constructor(private readonly todoRepository: TodoRepository) {}

  /**
   * Crear un nuevo TODO
   */
  create(createTodoDto: CreateTodoDto): Todo {
    const todo = new Todo({
      title: createTodoDto.title,
      description: createTodoDto.description,
      priority: createTodoDto.priority || Priority.MEDIUM,
    });

    return this.todoRepository.create(todo);
  }

  /**
   * Obtener todos los TODOs
   */
  findAll(): Todo[] {
    return this.todoRepository.findAll();
  }

  /**
   * Obtener TODO por ID
   */
  findOne(id: string): Todo {
    const todo = this.todoRepository.findById(id);
    
    if (!todo) {
      throw new NotFoundException(`Todo with ID "${id}" not found`);
    }

    return todo;
  }

  /**
   * Actualizar TODO
   */
  update(id: string, updateTodoDto: UpdateTodoDto): Todo {
    const existingTodo = this.findOne(id); // Lanza excepción si no existe

    existingTodo.update(updateTodoDto);

    const updated = this.todoRepository.update(id, existingTodo);

    if (!updated) {
      throw new NotFoundException(`Todo with ID "${id}" not found`);
    }

    return updated;
  }

  /**
   * Eliminar TODO
   */
  remove(id: string): void {
    const exists = this.todoRepository.exists(id);

    if (!exists) {
      throw new NotFoundException(`Todo with ID "${id}" not found`);
    }

    this.todoRepository.delete(id);
  }

  /**
   * Obtener estadísticas de TODOs
   */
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

  /**
   * Marcar TODO como completado
   */
  toggleComplete(id: string): Todo {
    const todo = this.findOne(id);
    todo.completed = !todo.completed;
    todo.updatedAt = new Date();
    
    return this.todoRepository.update(id, todo)!;
  }
}
```

**Validación:** El servicio debe:
- Inyectar el repository en el constructor
- Lanzar excepciones apropiadas (NotFoundException, etc.)
- Implementar toda la lógica de negocio
- NO acceder directamente a la persistencia

---

## 📋 PASO 7: CAPA DE PRESENTACIÓN (CONTROLLER)

### 7.1 Crear Controller: `src/todos/todos.controller.ts`

**REGLA:** El controller solo maneja HTTP, delega toda lógica al servicio.

```typescript
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
  ValidationPipe,
  UsePipes,
} from '@nestjs/common';
import { TodosService } from './todos.service';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';

@Controller('todos')
@UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
export class TodosController {
  constructor(private readonly todosService: TodosService) {}

  /**
   * Crear nuevo TODO
   * POST /todos
   */
  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createTodoDto: CreateTodoDto) {
    return this.todosService.create(createTodoDto);
  }

  /**
   * Listar todos los TODOs
   * GET /todos
   */
  @Get()
  findAll() {
    return this.todosService.findAll();
  }

  /**
   * Obtener estadísticas
   * GET /todos/stats
   */
  @Get('stats')
  getStats() {
    return this.todosService.getStats();
  }

  /**
   * Obtener TODO por ID
   * GET /todos/:id
   */
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.todosService.findOne(id);
  }

  /**
   * Actualizar TODO
   * PATCH /todos/:id
   */
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTodoDto: UpdateTodoDto) {
    return this.todosService.update(id, updateTodoDto);
  }

  /**
   * Toggle completed status
   * PATCH /todos/:id/toggle
   */
  @Patch(':id/toggle')
  toggleComplete(@Param('id') id: string) {
    return this.todosService.toggleComplete(id);
  }

  /**
   * Eliminar TODO
   * DELETE /todos/:id
   */
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string) {
    this.todosService.remove(id);
  }
}
```

**Validación:** El controller debe:
- Usar decoradores HTTP correctos
- Inyectar el servicio
- Tener ValidationPipe
- NO contener lógica de negocio

---

## 📋 PASO 8: CONFIGURACIÓN DEL MÓDULO

### 8.1 Actualizar Module: `src/todos/todos.module.ts`

**REGLA CRÍTICA:** Registrar TODOS los providers (Service y Repository).

```typescript
import { Module } from '@nestjs/common';
import { TodosService } from './todos.service';
import { TodosController } from './todos.controller';
import { TodoRepository } from './repositories/todo.repository';

@Module({
  controllers: [TodosController],
  providers: [
    TodosService,
    TodoRepository, // CRÍTICO: Registrar el repository
  ],
  exports: [TodosService], // Exportar si otros módulos lo necesitan
})
export class TodosModule {}
```

**Validación:** El módulo debe:
- Registrar TodoRepository en providers
- Registrar TodosService en providers
- Registrar TodosController en controllers

---

## 📋 PASO 9: CONFIGURACIÓN GLOBAL

### 9.1 Actualizar Main: `src/main.ts`

```typescript
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Validación global
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // CORS
  app.enableCors();

  const port = process.env.PORT || 3000;
  await app.listen(port);

  console.log(`🚀 Application is running on: http://localhost:${port}`);
  console.log(`📋 Todos endpoint: http://localhost:${port}/todos`);
}
bootstrap();
```

### 9.2 Verificar App Module: `src/app.module.ts`

```typescript
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TodosModule } from './todos/todos.module';

@Module({
  imports: [TodosModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
```

**Validación:** TodosModule debe estar en imports.

---

## 📋 PASO 10: TESTING Y VALIDACIÓN

### 10.1 Iniciar Aplicación

```bash
npm run start:dev
```

### 10.2 Tests con cURL

```bash
# 1. Crear TODO
curl -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Completar arquitectura N-capas","priority":"HIGH"}'

# 2. Listar TODOs
curl http://localhost:3000/todos

# 3. Obtener estadísticas
curl http://localhost:3000/todos/stats

# 4. Obtener TODO por ID (usar el ID del paso 1)
curl http://localhost:3000/todos/{ID}

# 5. Actualizar TODO
curl -X PATCH http://localhost:3000/todos/{ID} \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'

# 6. Toggle completed
curl -X PATCH http://localhost:3000/todos/{ID}/toggle

# 7. Eliminar TODO
curl -X DELETE http://localhost:3000/todos/{ID}
```

### 10.3 Validaciones de Errores

```bash
# Crear TODO sin título (debe fallar)
curl -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" \
  -d '{"description":"Sin título"}'

# Obtener TODO inexistente (debe retornar 404)
curl http://localhost:3000/todos/id-inexistente

# Prioridad inválida (debe fallar)
curl -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Test","priority":"INVALID"}'
```

---

## ✅ CHECKLIST DE VALIDACIÓN FINAL

### Estructura de Archivos:
- [ ] `src/todos/entities/todo.entity.ts` existe y exporta `Todo` y `Priority`
- [ ] `src/todos/dto/create-todo.dto.ts` existe con validaciones
- [ ] `src/todos/dto/update-todo.dto.ts` existe con validaciones
- [ ] `src/todos/repositories/todo.repository.ts` existe y usa Map
- [ ] `src/todos/todos.service.ts` existe e inyecta repository
- [ ] `src/todos/todos.controller.ts` existe con todos los endpoints
- [ ] `src/todos/todos.module.ts` registra todos los providers

### Funcionalidad:
- [ ] Servidor arranca sin errores
- [ ] POST /todos crea un TODO
- [ ] GET /todos retorna array de TODOs
- [ ] GET /todos/:id retorna un TODO específico
- [ ] GET /todos/stats retorna estadísticas
- [ ] PATCH /todos/:id actualiza un TODO
- [ ] PATCH /todos/:id/toggle cambia el estado completed
- [ ] DELETE /todos/:id elimina un TODO
- [ ] Validaciones de DTO funcionan correctamente
- [ ] Errores 404 para IDs inexistentes

### Arquitectura:
- [ ] Entity es pura (sin dependencias)
- [ ] DTOs tienen validaciones completas
- [ ] Repository usa Map (no BD externa)
- [ ] Service contiene toda la lógica de negocio
- [ ] Controller solo maneja HTTP
- [ ] Separation of concerns respetada
- [ ] Dependency injection funcionando

---

## 🚨 ERRORES COMUNES A EVITAR

### ❌ ERROR 1: No registrar el Repository en el módulo
```typescript
// MAL
@Module({
  providers: [TodosService], // Falta TodoRepository
})

// BIEN
@Module({
  providers: [TodosService, TodoRepository],
})
```

### ❌ ERROR 2: Repository sin @Injectable()
```typescript
// MAL
export class TodoRepository { }

// BIEN
@Injectable()
export class TodoRepository { }
```

### ❌ ERROR 3: Usar BD externa en lugar de memoria
```typescript
// MAL
private todos: Todo[] = []; // Array simple puede causar problemas

// BIEN
private todos: Map<string, Todo> = new Map(); // Map es más eficiente
```

### ❌ ERROR 4: Lógica de negocio en el Controller
```typescript
// MAL - Controller con lógica
@Post()
create(@Body() dto: CreateTodoDto) {
  const todo = new Todo(dto); // ❌ Lógica en controller
  return this.repository.create(todo);
}

// BIEN - Delegar al Service
@Post()
create(@Body() dto: CreateTodoDto) {
  return this.todosService.create(dto); // ✅ Service maneja lógica
}
```

### ❌ ERROR 5: No validar DTOs
```typescript
// MAL - Sin decoradores de validación
export class CreateTodoDto {
  title: string; // ❌ Sin validación
}

// BIEN - Con validaciones
export class CreateTodoDto {
  @IsString()
  @IsNotEmpty()
  title: string; // ✅ Validado
}
```

---

## 📊 DIAGRAMA DE FLUJO DE UNA PETICIÓN

```
Cliente HTTP
    │
    ▼
Controller (todos.controller.ts)
    │ - Recibe petición HTTP
    │ - Valida con DTOs
    │ - Extrae parámetros
    ▼
Service (todos.service.ts)
    │ - Aplica lógica de negocio
    │ - Maneja validaciones de dominio
    │ - Orquesta operaciones
    ▼
Repository (todo.repository.ts)
    │ - Abstrae persistencia
    │ - Operaciones CRUD
    │ - Acceso a Map (in-memory)
    ▼
Entity (todo.entity.ts)
    │ - Representa modelo de dominio
    │ - Métodos de negocio propios
    └─ DTO (usado para transferencia)
```

---

## 🎯 PRINCIPIOS ARQUITECTÓNICOS APLICADOS

1. **Single Responsibility Principle (SRP)**
   - Cada capa tiene UNA responsabilidad
   - Controller: HTTP
   - Service: Lógica de negocio
   - Repository: Persistencia
   - Entity: Modelo de dominio

2. **Dependency Inversion Principle (DIP)**
   - Service depende de abstracción (Repository)
   - No depende de implementación concreta

3. **Separation of Concerns (SoC)**
   - Preocupaciones separadas en capas distintas
   - Cambios en una capa no afectan otras

4. **Open/Closed Principle**
   - Abierto para extensión
   - Cerrado para modificación

---

## 📝 COMANDOS DE RESUMEN

```bash
# Setup completo
npm install -g @nestjs/cli
nest new project-name
cd project-name
npm install class-validator class-transformer uuid
npm install --save-dev @types/uuid

# Generar estructura
nest g module todos
nest g controller todos --no-spec
nest g service todos --no-spec
mkdir -p src/todos/{entities,dto,repositories}

# Crear archivos (copiar código de arriba)
# - entities/todo.entity.ts
# - dto/create-todo.dto.ts
# - dto/update-todo.dto.ts
# - repositories/todo.repository.ts
# - todos.service.ts (actualizar)
# - todos.controller.ts (actualizar)
# - todos.module.ts (actualizar)

# Iniciar
npm run start:dev

# Probar
curl -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Test TODO","priority":"HIGH"}'
```

---

## 🎓 RESULTADO FINAL ESPERADO

Al completar esta guía, tendrás:

✅ Aplicación NestJS funcional con arquitectura en capas
✅ Base de datos en memoria (Map)
✅ CRUD completo de TODOs
✅ Validación automática de DTOs
✅ Manejo de errores apropiado
✅ Separación de responsabilidades clara
✅ Código mantenible y escalable
✅ Endpoints RESTful funcionando

---

**FIN DE LA GUÍA - ARQUITECTURA N-CAPAS CON NESTJS**
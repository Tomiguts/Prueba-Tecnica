# Task Manager - Proyecto (Backend + Frontend)

AplicaciÃ³n ejemplo: gestor de tareas (to-do) con arquitectura en capas (NestJS backend y React + Vite frontend).

Este repositorio contiene dos proyectos separados:

- `backend/` - API REST con NestJS (in-memory, Map) y endpoints para gestionar tareas.
- `frontend/` - UI en React (Vite) que consume la API del backend.

Requisitos previos:

- Node.js >= 18
- Git (opcional)

Estructura:

```
./
├─ backend/
├─ frontend/
└─ nestjs-layered-architecture-guide.md
```

Backend - comandos (PowerShell):

```powershell
cd "c:\Users\Tomas\Documents\entrevista\Prueba tecnica\backend"
npm install
npm run start:dev
```

El servidor corre en http://localhost:3000

Endpoints:

- GET  /tasks
- POST /tasks
- PUT  /tasks/:id/complete
- DELETE /tasks/:id

Frontend - comandos (PowerShell):

```powershell
cd "c:\Users\Tomas\Documents\entrevista\Prueba tecnica\frontend"
npm install
npm run dev
```

Vite sirve la app en http://localhost:5173 por defecto.

Config de la API (frontend): editar `frontend/.env` si es necesario:

```
VITE_API_BASE_URL=http://localhost:3000
```

Problemas comunes:

- Puerto en uso: matar procesos node o cambiar puerto.
- npm install con conflictos: borrar node_modules y package-lock.json y reinstalar.
- CORS: el backend tiene CORS habilitado; si hay error revisa los valores de VITE_API_BASE_URL.

Si quieres, puedo agregar README por separado en `backend/` y `frontend/`, o crear un script "dev" en la raiz para levantar ambos proyectos simultaneamente.

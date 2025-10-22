
# mi-proyecto (Plantilla)

Plantilla lista para ejecutar de un **CRUD de Mascotas** con Node.js, TypeScript y Prisma (SQLite).
Rutas y nombres en español: `/mascotas`, `/dueños`, `/razas`.

## Pasos para ejecutar

1. Instala dependencias:
```bash
npm install
```

2. Genera cliente Prisma y aplica migración inicial:
```bash
npx prisma generate
npx prisma migrate dev --name init
```

3. Ejecuta en modo desarrollo:
```bash
npm run dev
```

El servidor corre por defecto en `http://localhost:3000`.

## Endpoints principales
- `POST /duenos` -> crear dueño
- `GET /duenos` -> listar dueños
- `POST /razas` -> crear raza
- `GET /razas` -> listar razas
- `POST /mascotas` -> crear mascota
- `GET /mascotas` -> listar mascotas (paginación: ?page=1&pageSize=10)
- `GET /mascotas/:id` -> ver mascota
- `PUT /mascotas/:id` -> actualizar mascota
- `DELETE /mascotas/:id` -> eliminar mascota

## Notas
- DB: SQLite (`prisma/dev.db`) se crea después de correr la migración.
- Esta plantilla usa una estructura simple con carpetas: domain, infrastructure, presentation.

Hecho por sergio, todos los derechos reservados, profe pongame un 5 trasnoche por su culpa

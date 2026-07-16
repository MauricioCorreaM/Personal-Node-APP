# Arquitectura base

## Estructura del repositorio

- `apps/api`: API HTTP y, mas adelante, servidor de tiempo real
- `apps/web`: interfaz de usuario
- `packages/shared`: tipos, contratos y utilidades compartidas
- `docs`: memoria del proyecto y del proceso de aprendizaje

## Decisiones tomadas

- Monorepo con `pnpm workspaces`
- `TypeScript` desde el dia 1
- `Express` como backend principal
- `Next.js` solo como frontend
- `PostgreSQL` como base de datos objetivo
- `Drizzle` como capa de datos inicial
- `Socket.IO` para la app real
- Mini labs tecnicos para entender fundamentos antes de usar capas mas altas

## Principios de trabajo

- mantener fronteras claras entre frontend y backend
- preferir pasos pequenos que se puedan entender
- documentar decisiones para continuar en futuras sesiones
- introducir complejidad por fases, no toda al mismo tiempo

## Fases previstas

1. Fundacion del repo y memoria viva
2. Backend Express minimo y rutas basicas
3. Frontend Next minimo y conexion con la API
4. Autenticacion con sesiones y cookies
5. Modelo de proyectos y tareas
6. Base de datos con PostgreSQL y Drizzle
7. Tiempo real con Socket.IO
8. Pruebas y endurecimiento del proyecto


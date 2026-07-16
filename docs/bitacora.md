# Bitacora del proyecto

## 2026-07-14

### Decisiones tomadas

- El proyecto sera una app colaborativa de proyectos y tareas.
- Se usara un monorepo con `pnpm workspaces`.
- El backend principal sera `Express`.
- El frontend sera `Next.js` solo como interfaz.
- Se trabajara con `TypeScript` desde el inicio.
- La base de datos objetivo sera `PostgreSQL`.
- La capa de datos elegida para fase 1 sera `Drizzle`.
- El tiempo real de la app real sera con `Socket.IO`.
- Se haran mini labs para aprender mejor el core de Node y de WebSocket.

### Situacion actual

- El repositorio estaba vacio salvo por `.git`.
- `Node.js` y `pnpm` estan disponibles en el entorno.
- `Docker` y `psql` aun no estan instalados.
- Ya existe un monorepo funcional con `apps/api`, `apps/web`, `packages/shared` y `docs`.
- La API base de `Express` responde en `GET /health`.
- El frontend base de `Next.js` carga una landing y una pantalla inicial de dashboard.
- Las dependencias quedaron sincronizadas y se aprobaron los builds necesarios de `esbuild` y `sharp`.
- `TypeScript` quedo fijado en `^5.9.0` para mantener compatibilidad estable con `Next.js`.

### Criterio de trabajo acordado

- Formato de sesion: explicacion + reto + revision.
- Documentacion viva en espanol dentro del repo.
- Prioridad: aprender Node con una arquitectura clara, sin mezclar demasiadas responsabilidades desde el inicio.

### Comandos utiles confirmados

- `pnpm run dev:api`
- `pnpm run dev:web`
- `pnpm run typecheck`

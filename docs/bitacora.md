# Bitacora del proyecto

## 2026-07-16

### Avances

- La ruta `GET /health` se separo en el modulo `apps/api/src/routes/health.ts`.
- `apps/api/src/index.ts` ahora monta el router dedicado de salud.
- El frontend ya consulta `/health` para verificar conectividad con la API.
- Se validaron `typecheck`, `build` y una peticion real a `GET /health`.
- Se creo `docs/contexto-base.md` como referencia canonica para futuras sesiones.
- Se creo `docs/prompt-inicio-sesion.md` para reiniciar contexto de trabajo sin depender del chat anterior.
- Se explico la estructura del monorepo y el rol de los scripts principales.
- Se valido `typecheck` y tambien respuestas reales de `404` y `400` para JSON invalido.

### Acuerdo de trabajo

- El asistente tiene la obligacion de actualizar la documentacion necesaria cada vez que avancemos en el proyecto.
- Cuando una tarea quede bien y lista para cerrar, la documentacion relacionada se actualiza en la misma sesion antes de seguir avanzando.
- La prioridad es que el estudiante aprenda los conceptos y los pueda explicar con sus propias palabras.
- Salvo pedido explicito del usuario, el asistente no debe hacer cambios de codigo por defecto.
- El formato esperado sigue siendo `explicacion + reto + revision`, con el asistente actuando como profesor y guia tecnico.
- Cuando aporte valor, la sesion tambien debe preparar para entrevistas tecnicas: conceptos, decisiones y tradeoffs.

### Siguiente foco

- Crear el primer mini reto guiado del backend usando la estructura actual de rutas y middlewares.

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

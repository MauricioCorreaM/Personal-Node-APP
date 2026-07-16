# Aprende Node

Repositorio base para aprender `Node.js` construyendo una aplicacion full stack paso a paso.

## Stack inicial

- `pnpm workspaces` para el monorepo
- `Express` para la API
- `Next.js` para el frontend
- `TypeScript` desde el dia 1
- `Drizzle` y `PostgreSQL` en una fase posterior
- `Socket.IO` en una fase posterior

## Estructura

- `apps/api`: backend con Express
- `apps/web`: frontend con Next.js
- `packages/shared`: tipos y utilidades compartidas
- `docs`: memoria viva del proyecto

## Primeros comandos

```bash
pnpm install
pnpm run dev:api
pnpm run dev:web
pnpm run typecheck
```

## Documentacion viva

Antes de cada nueva sesion, revisa estos archivos:

- `docs/contexto-base.md`
- `docs/vision.md`
- `docs/arquitectura.md`
- `docs/backlog.md`
- `docs/bitacora.md`
- `docs/siguiente-paso.md`

## Arranque recomendado

Si abres una sesion nueva con Codex, usa primero:

- `docs/contexto-base.md` como archivo canonico de contexto
- `docs/prompt-inicio-sesion.md` como prompt reutilizable de arranque

## Objetivo pedagogico

No vamos a construir solo "algo que funcione". Vamos a construir un proyecto que nos permita entender:

- como se organiza una app Node real
- como separar frontend, backend y codigo compartido
- como pensar rutas, middlewares y servicios
- como trabajar con base de datos y tiempo real por fases

## Modo de trabajo pedagogico

La prioridad de este repo es que el estudiante aprenda a pensar y construir por si mismo.

- el asistente debe comportarse como profesor y guia tecnico, no como ejecutor por defecto
- salvo que el usuario lo pida de forma explicita, el asistente no debe hacer cambios de codigo
- primero se explican los conceptos, luego se propone un reto y despues se revisa la solucion
- no basta con leer lo que hace el asistente: cada sesion debe ayudar a entender el por que y el para que
- cuando aplique, las explicaciones tambien deben preparar para entrevistas tecnicas: conceptos, tradeoffs y forma de razonarlos

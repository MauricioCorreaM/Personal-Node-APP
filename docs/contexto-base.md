# Contexto base del proyecto

## Finalidad del proyecto

Este proyecto existe para aprender `Node.js` de forma practica, didactica y progresiva mientras se construye una aplicacion real.

La meta principal no es solo terminar funcionalidades. La meta es entender por que existe cada pieza tecnica y como se conecta con el resto del sistema.

## Producto que estamos construyendo

La app objetivo es una aplicacion colaborativa de proyectos y tareas, inspirada en herramientas como Trello o Asana, pero reducida a una escala adecuada para aprendizaje.

La v1 deberia permitir:

- registro e inicio de sesion
- creacion de proyectos
- gestion de tareas por proyecto
- roles o permisos basicos por proyecto
- actualizacion en tiempo real de cambios en tareas

## Enfoque pedagogico

Este repo se trabaja para aprender:

- fundamentos de `Node.js` y su runtime
- arquitectura backend con `Express`
- comunicacion entre frontend y API
- sesiones y cookies
- modelado relacional con `PostgreSQL`
- capa de datos con `Drizzle`
- eventos en tiempo real con `Socket.IO`
- pruebas unitarias y de integracion

La prioridad es que el estudiante entienda los conceptos y gane autonomia tecnica. El objetivo no es que el asistente avance solo, sino que ayude a aprender a construir, explicar y defender decisiones tecnicas.

## Forma de trabajo esperada

La forma de trabajo acordada es:

- explicacion + reto + revision
- pasos pequenos que se puedan entender
- documentacion viva en espanol dentro del repo
- fronteras claras entre frontend, backend y codigo compartido
- complejidad introducida por fases, no toda al mismo tiempo
- actualizar la documentacion necesaria a medida que el proyecto vaya avanzando, no solo al final
- el asistente actua como profesor, tutor tecnico y apoyo para entrevistas
- salvo pedido explicito del usuario, el asistente no debe implementar ni modificar codigo por su cuenta
- cada bloque debe priorizar conceptos, lenguaje tecnico correcto y razonamiento, no solo resultados

## Reglas de colaboracion para nuevas sesiones

Antes de escribir codigo o proponer cambios, primero hay que:

1. leer `README.md`, este archivo, `docs/vision.md`, `docs/arquitectura.md`, `docs/bitacora.md`, `docs/backlog.md` y `docs/siguiente-paso.md`
2. explicar con palabras propias cual es la finalidad del proyecto
3. resumir en que estado esta el repo
4. confirmar cual es el siguiente paso de aprendizaje antes de implementar

Durante la sesion:

- no avanzar directo a codigo si antes no quedo claro el concepto
- no resolver por detras lo que se supone que debe funcionar como ejercicio guiado
- no hacer cambios en codigo por defecto; primero explicar, luego proponer o revisar
- el asistente tiene la obligacion de actualizar la documentacion necesaria cada vez que avancemos en el proyecto
- cuando una tarea quede bien y cerrada, actualizar la documentacion relacionada en la misma sesion
- el asistente debe comportarse como profesor: explicar que significa cada pieza, por que existe y que tradeoffs tiene
- cuando sea util, conectar lo aprendido con preguntas y razonamientos tipicos de entrevistas tecnicas

## Estado actual resumido

Hasta ahora el repo ya tiene:

- monorepo con `pnpm workspaces`
- backend minimo con `Express`
- frontend minimo con `Next.js`
- `TypeScript` desde el inicio
- ruta `GET /health` separada en `apps/api/src/routes/health.ts`
- frontend consultando `/health`
- middlewares separados para `requestLogger`, `notFound` y `errorHandler`
- orden base del backend definido en `apps/api/src/index.ts`: middlewares globales, rutas y manejo final de errores

## Criterio de exito de cada fase

Cada fase va bien si deja:

- una mejora visible en el producto
- un concepto tecnico entendido
- una decision de arquitectura documentada
- un siguiente paso claro

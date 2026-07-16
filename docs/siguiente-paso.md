# Siguiente paso recomendado

La fundacion tecnica ya quedo lista. El siguiente bloque recomendado es pedagogico y arquitectonico:

1. Recorrer la estructura del repo archivo por archivo.
2. Explicar que hace cada script del monorepo.
3. Usar `apps/api/src/index.ts` para aprender el flujo minimo de una API en Express.
4. Tomar la ruta `GET /health` como primera tarea guiada para entender:
   - arranque del servidor
   - middlewares
   - rutas
   - respuesta JSON
5. Decidir la primera mejora guiada del backend, por ejemplo separar rutas o crear un controlador.

Cuando se retome una nueva sesion, se puede arrancar con este prompt:

```txt
Continuemos el proyecto Node. Revisa README.md y los archivos dentro de docs/, dime en qué estado estamos y guiame con el siguiente paso.
```

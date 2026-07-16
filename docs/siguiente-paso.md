# Siguiente paso recomendado

La fundacion tecnica ya quedo lista y la primera ruta guiada ya existe. El siguiente bloque recomendado es pedagogico y arquitectonico:

1. Recorrer la estructura del repo archivo por archivo.
2. Explicar que hace cada script del monorepo.
3. Usar `apps/api/src/index.ts` y `apps/api/src/routes/health.ts` para entender:
   - arranque del servidor
   - middlewares globales
   - `Router` de Express
   - respuesta JSON
4. Implementar la siguiente mejora guiada del backend:
   - middleware de logging
   - middleware `notFound`
   - middleware `errorHandler`
5. Luego crear el primer mini reto guiado para practicar una ruta nueva con la misma estructura.

Cuando se retome una nueva sesion, se puede arrancar con este prompt:

```txt
Continuemos el proyecto Node. Revisa README.md y los archivos dentro de docs/, dime en qué estado estamos y guiame con el siguiente paso.
```

import cors from "cors";
import express from "express";
import healthRoute from "./routes/health.js";
import echoRoute from "./routes/echo.js";
import errorHandler from "./middlewares/error-handler.js";
import notFoundHandler from "./middlewares/not-found.js";
import requestLogger from "./middlewares/request-logger.js";

const app = express();
const port = Number(process.env.PORT ?? 4000);
const clientOrigin = process.env.CLIENT_ORIGIN ?? "http://localhost:3000";

// Apply middlewares: Esto va primero porque queremos que se ejecuten antes de las rutas y verificar que todo este bien. Si no, no se ejecutan las rutas.
app.use(requestLogger);

// Apply CORS middleware: Esto es para permitir que el cliente (frontend) pueda hacer peticiones a la API desde otro origen (dominio). Esto es importante para evitar problemas de seguridad y permitir que la aplicación funcione correctamente.
app.use(
  cors({
    origin: clientOrigin,
    credentials: true,
  }),
);

// El express.json() es un middleware que se encarga de parsear el body de las peticiones que vienen en formato JSON. Esto es importante porque muchas veces las peticiones que hacemos desde el cliente (frontend) vienen con datos en formato JSON, y necesitamos poder acceder a esos datos en el backend (API). Si no usamos este middleware, no podremos acceder a los datos del body de la petición y no podremos procesarlos correctamente.
app.use(express.json());

app.use(healthRoute);

app.use(echoRoute);

app.get("/", (_request, response) => {
  response.json({
    project: "aprende-node",
    message: "Middlewares y manejo de errores basicos. Separado en archivos para mantener el código limpio y organizado.",
    nextStep: "Agrega más rutas y middlewares según sea necesario.",
  });
});

// 404 handler
app.use(notFoundHandler);

// error handler
app.use(errorHandler);  

// Start the server
app.listen(port, () => {
  console.log(`API escuchando en http://localhost:${port}`);
});


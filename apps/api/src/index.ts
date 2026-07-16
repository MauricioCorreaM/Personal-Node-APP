import cors from "cors";
import express from "express";

const app = express();
const port = Number(process.env.PORT ?? 4000);
const clientOrigin = process.env.CLIENT_ORIGIN ?? "http://localhost:3000";

app.use(
  cors({
    origin: clientOrigin,
    credentials: true,
  }),
);
app.use(express.json());

app.get("/", (_request, response) => {
  response.json({
    project: "aprende-node",
    message: "API base lista para empezar a aprender Express.",
    nextStep: "Crear la primera ruta guiada y entender middlewares.",
  });
});

app.get("/health", (_request, response) => {
  response.json({
    status: "ok",
    message: "La API esta viva.",
    timestamp: new Date().toISOString(),
  });
});

app.listen(port, () => {
  console.log(`API escuchando en http://localhost:${port}`);
});


import cors from "cors";
import express from "express";
import healthRoute from "./routes/health.js";
import echoRoute from "./routes/echo.js";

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

app.use(healthRoute);

app.use(echoRoute);

app.get("/", (_request, response) => {
  response.json({
    project: "aprende-node",
    message: "API base lista para empezar a aprender Express.",
    nextStep: "Introducir middlewares y manejo de errores basicos.",
  });
});

app.listen(port, () => {
  console.log(`API escuchando en http://localhost:${port}`);
});


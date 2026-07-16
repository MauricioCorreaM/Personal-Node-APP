import express from "express";

const healthRoute = express.Router();

healthRoute.get("/health", (_request, response) => {
  response.json({
    status: "ok",
    message: "La API esta viva.",
    timestamp: new Date().toISOString(),
  });
});

export default healthRoute;
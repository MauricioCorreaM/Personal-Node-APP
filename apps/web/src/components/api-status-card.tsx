"use client";

import { useEffect, useState } from "react";

type ApiStatus =
  | {
      state: "loading";
      detail: string;
    }
  | {
      state: "ready";
      detail: string;
      timestamp: string;
    }
  | {
      state: "error";
      detail: string;
    };

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

export function ApiStatusCard() {
  const [status, setStatus] = useState<ApiStatus>({
    state: "loading",
    detail: "Consultando la API base...",
  });

  useEffect(() => {
    let cancelled = false;

    async function loadStatus() {
      try {
        const response = await fetch(`${apiUrl}/health`);

        if (!response.ok) {
          throw new Error(`Respuesta inesperada: ${response.status}`);
        }

        const data = (await response.json()) as {
          message: string;
          timestamp: string;
        };

        if (!cancelled) {
          setStatus({
            state: "ready",
            detail: data.message,
            timestamp: data.timestamp,
          });
        }
      } catch (error) {
        if (!cancelled) {
          setStatus({
            state: "error",
            detail:
              error instanceof Error
                ? error.message
                : "No se pudo consultar la API.",
          });
        }
      }
    }

    void loadStatus();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <article className="info-panel">
      <h3>Estado de la API</h3>
      {status.state === "loading" ? (
        <p className="status-line">{status.detail}</p>
      ) : null}
      {status.state === "ready" ? (
        <>
          <p className="status-line">
            <span className="status-ok">Conectada:</span> {status.detail}
          </p>
          <p className="status-line">Ultimo pulso: {status.timestamp}</p>
        </>
      ) : null}
      {status.state === "error" ? (
        <p className="status-line">
          <span className="status-error">Sin conexion:</span> {status.detail}
        </p>
      ) : null}
      <ul className="list">
        <li>URL esperada: {apiUrl}</li>
        <li>Primera ruta: `GET /health`</li>
        <li>Proxima meta: entender middlewares y controladores</li>
      </ul>
    </article>
  );
}


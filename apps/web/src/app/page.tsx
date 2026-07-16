import Link from "next/link";
import { ApiStatusCard } from "../components/api-status-card";

export default function HomePage() {
  return (
    <main className="page-shell">
      <section className="hero-card">
        <div className="hero-grid">
          <span className="eyebrow">Fase 1 · Fundacion</span>

          <div>
            <h1 className="headline">Aprender Node construyendo una app real.</h1>
            <p className="lead">
              Este proyecto sera nuestro laboratorio para practicar Express,
              TypeScript, arquitectura full stack, base de datos, sesiones y
              tiempo real sin perder claridad pedagogica.
            </p>
          </div>

          <div className="hero-actions">
            <Link className="button button-primary" href="https://nodejs.org/en/learn">
              Repasar Node
            </Link>
            <Link className="button button-secondary" href="/dashboard">
              Ver proxima pantalla
            </Link>
          </div>

          <div className="panel-row">
            <article className="info-panel">
              <h2>Que montamos hoy</h2>
              <ul className="list">
                <li>Monorepo con workspaces.</li>
                <li>API base con Express y ruta `/health`.</li>
                <li>Frontend base con Next.js.</li>
                <li>Documentacion viva para futuras sesiones.</li>
              </ul>
            </article>

            <ApiStatusCard />
          </div>
        </div>
      </section>
    </main>
  );
}


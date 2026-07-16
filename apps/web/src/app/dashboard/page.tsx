import Link from "next/link";

export default function DashboardPage() {
  return (
    <main className="page-shell">
      <section className="hero-card">
        <div className="hero-grid">
          <span className="eyebrow">Pantalla inicial</span>
          <div>
            <h1 className="headline">Dashboard de ejemplo</h1>
            <p className="lead">
              Esta pagina existe para marcar desde ya la separacion entre una
              landing publica y una zona autenticada del producto. Mas adelante
              la convertiremos en el panel real de proyectos.
            </p>
          </div>
          <div className="panel-row">
            <article className="info-panel">
              <h2>Lo que vendra aqui</h2>
              <ul className="list">
                <li>Listado de proyectos del usuario.</li>
                <li>Boton para crear proyecto.</li>
                <li>Actividad reciente y tareas pendientes.</li>
              </ul>
            </article>
            <article className="info-panel">
              <h2>Siguiente hito tecnico</h2>
              <p className="status-line">
                Crear y entender la primera ruta guiada en Express antes de
                entrar a autenticacion y base de datos.
              </p>
            </article>
          </div>
          <div className="hero-actions">
            <Link className="button button-secondary" href="/">
              Volver al inicio
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}


import { usePlan } from '../context/plan';
import { calcularProgreso } from '../utils/plan';

export default function Progreso() {
  const { plan } = usePlan();
  const datos = calcularProgreso(plan);

  return (
    <>
      <span className="eyebrow">CADA SESIÓN CUENTA</span>

      <h1>Mi progreso</h1>

      <div className="progress-grid">
        <article className="card">
          <h2>Sesiones planificadas</h2>
          <strong className="number" data-cy="planificadas">
            {datos.total}
          </strong>
        </article>

        <article className="card">
          <h2>Completadas</h2>
          <strong className="number" data-cy="completadas">
            {datos.completos}
          </strong>
        </article>

        <article className="card">
          <h2>Minutos realizados</h2>
          <strong className="number" data-cy="minutos">
            {datos.minutos}
          </strong>
        </article>

        <article className="card">
          <h2>Calorías estimadas</h2>
          <strong className="number" data-cy="calorias">
            {datos.calorias}
          </strong>
          <p>kcal acumuladas</p>
          <small>
            Valores orientativos de los entrenamientos completados.
          </small>
        </article>
      </div>

      <section className="card progress">
        <h2>Avance del plan</h2>

        <strong data-cy="porcentaje">
          {datos.porcentaje}%
        </strong>

        <progress
          aria-label="Avance del plan"
          max="100"
          value={datos.porcentaje}
        />
      </section>
    </>
  );
}
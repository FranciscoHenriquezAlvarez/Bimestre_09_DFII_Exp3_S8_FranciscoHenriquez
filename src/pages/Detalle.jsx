import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@apollo/client/react';
import { DETALLE } from '../graphql/queries';
import { usePlan } from '../context/plan';

export default function Detalle() {
  const { id } = useParams();
  const { data, loading, error, refetch } = useQuery(DETALLE, {
    variables: { id },
  });
  const { agregar } = usePlan();
  const [fecha, setFecha] = useState('');
  const [mensaje, setMensaje] = useState('');

  if (loading) {
    return <p role="status">Cargando detalle…</p>;
  }

  if (error) {
    return (
      <div role="alert">
        <p>No fue posible cargar el detalle.</p>
        <button onClick={() => { refetch().catch(() => {}); }}>
          Reintentar
        </button>
      </div>
    );
  }

  const item = data?.entrenamiento;

  if (!item) {
    return (
      <>
        <h1>Entrenamiento no encontrado</h1>
        <Link to="/entrenamientos">Volver al catálogo</Link>
      </>
    );
  }

  return (
    <>
      <Link to="/entrenamientos">← Volver al catálogo</Link>

      <p className="eyebrow">DETALLE / GRAPHQL</p>

      <h1>{item.titulo}</h1>
      <p>{item.descripcion}</p>

      <div className="metrics">
        <span>{item.duracion} min</span>
        <span>{item.categoria}</span>
        <span>{item.calorias} kcal estimadas</span>
      </div>

      <div className="detail-grid">
        <section className="card">
          <h2>Ejercicios y repeticiones</h2>

          <ul>
            {item.ejercicios.map(ejercicio => (
              <li key={ejercicio.nombre}>
                {ejercicio.nombre} · {ejercicio.repeticiones}
              </li>
            ))}
          </ul>

          <small>
            Datos simulados; calorías orientativas, no mediciones reales.
          </small>
        </section>

        <form
          className="card"
          onSubmit={event => {
            event.preventDefault();
            agregar(item, fecha);
            setMensaje('Entrenamiento agregado al plan.');
          }}
        >
          <h2>Agenda tu sesión</h2>

          <label htmlFor="fecha-entrenamiento">
            Fecha del entrenamiento
            <input
              id="fecha-entrenamiento"
              name="fecha"
              data-cy="fecha"
              type="date"
              required
              value={fecha}
              onChange={event => setFecha(event.target.value)}
            />
          </label>

          <button data-cy="agregar" type="submit">
            Agregar a mi plan
          </button>

          <p role="status">{mensaje}</p>

          <Link to="/mi-plan">Ver mi plan</Link>
        </form>
      </div>
    </>
  );
}
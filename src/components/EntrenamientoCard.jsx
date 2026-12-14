import { Link } from 'react-router-dom';

export default function EntrenamientoCard({ item }) {
  return (
    <article className="card" data-cy="entrenamiento-card">
      <div className="card-top"><span className="tag">{item.categoria}</span><span>{item.nivel}</span></div>
      <h2>{item.titulo}</h2>
      <p>{item.duracion} min · Sesión guiada</p>
      <Link className="button secondary" data-cy={`detalle-${item.id}`} to={`/entrenamientos/${item.id}`}>Ver detalles</Link>
    </article>
  );
}

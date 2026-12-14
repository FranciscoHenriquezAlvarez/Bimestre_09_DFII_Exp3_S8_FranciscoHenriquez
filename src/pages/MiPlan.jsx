import { Link } from 'react-router-dom';
import { usePlan } from '../context/plan';
export default function MiPlan() {
  const { plan, alternar, eliminar } = usePlan();
  return <><span className="eyebrow">ORGANIZA TU SEMANA</span><h1>Mi plan</h1>{plan.length === 0 ? <p>Aún no tienes sesiones. <Link to="/entrenamientos">Explorar catálogo</Link></p> : <div className="plan-list">{plan.map(item => <article className="card plan-row" data-cy="sesion" key={item.clave}><div><h2>{item.titulo}</h2><p>{item.fecha} · {item.duracion} min · {item.completado ? 'Completado' : 'Pendiente'}</p></div><div className="actions"><button data-cy="completar" onClick={() => alternar(item.clave)}>{item.completado ? 'Marcar pendiente' : 'Completar'}</button><button className="secondary" data-cy="eliminar" onClick={() => eliminar(item.clave)}>Eliminar</button></div></article>)}</div>}</>;
}

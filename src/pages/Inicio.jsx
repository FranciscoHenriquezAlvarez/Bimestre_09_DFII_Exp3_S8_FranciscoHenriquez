import { Link } from 'react-router-dom';
export default function Inicio() {
  return (
    <><section className="hero"><div><span className="eyebrow">TU RITMO. TU META.</span><h1>Entrena hoy.<br/>Avanza cada día.</h1><p>Encuentra tu entrenamiento, organiza tu semana y celebra cada logro.</p><Link className="button" data-cy="explorar" to="/entrenamientos">Explorar entrenamientos →</Link></div><div className="hero-art" aria-hidden="true"><span>MF</span><small>MOVE / FEEL / REPEAT</small></div></section><section className="grid intro"><article className="card"><h2>01 · Explora</h2><p>12 sesiones en seis categorías.</p></article><article className="card"><h2>02 · Planifica</h2><p>Elige una fecha para cada sesión.</p></article><article className="card"><h2>03 · Progresa</h2><p>Registra tus sesiones completadas.</p></article></section></>
  );
}

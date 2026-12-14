import { useEffect, useState } from 'react';
import { categorias } from '../data/entrenamientos';
import {
  obtenerEntrenamientos,
  limpiarCache,
} from '../services/entrenamientosService';
import EntrenamientoCard from '../components/EntrenamientoCard';

export default function Entrenamientos() {
  const [estado, setEstado] = useState({
    datos: [],
    error: '',
    cargando: true,
  });

  const [intento, setIntento] = useState(0);
  const [busqueda, setBusqueda] = useState('');
  const [categoria, setCategoria] = useState('Todas');

  useEffect(() => {
    const controller = new AbortController();

    obtenerEntrenamientos(controller.signal)
      .then(datos => {
        if (!controller.signal.aborted) {
          setEstado({
            datos,
            error: '',
            cargando: false,
          });
        }
      })
      .catch(error => {
        if (!controller.signal.aborted) {
          setEstado({
            datos: [],
            error: error.message,
            cargando: false,
          });
        }
      });

    return () => controller.abort();
  }, [intento]);

  const visibles = estado.datos.filter(item =>
    (categoria === 'Todas' || item.categoria === categoria) &&
    item.titulo.toLowerCase().includes(busqueda.trim().toLowerCase())
  );

  return (
    <>
      <span className="eyebrow">CATÁLOGO / REST</span>

      <h1>Encuentra tu próxima sesión</h1>

      <div className="filters">
        <label htmlFor="buscar-entrenamiento">
          Buscar entrenamiento
          <input
            id="buscar-entrenamiento"
            name="busqueda"
            data-cy="buscar"
            value={busqueda}
            onChange={event => setBusqueda(event.target.value)}
            placeholder="Ej. cardio"
          />
        </label>

        <label htmlFor="categoria-entrenamiento">
          Categoría
          <select
            id="categoria-entrenamiento"
            name="categoria"
            data-cy="categoria"
            value={categoria}
            onChange={event => setCategoria(event.target.value)}
          >
            {['Todas', ...categorias].map(item => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
      </div>

      {estado.cargando ? (
        <p role="status">Cargando entrenamientos…</p>
      ) : estado.error ? (
        <div role="alert">
          <p>{estado.error}</p>

          <button
            onClick={() => {
              limpiarCache();

              setEstado({
                datos: [],
                error: '',
                cargando: true,
              });

              setIntento(valor => valor + 1);
            }}
          >
            Reintentar
          </button>
        </div>
      ) : (
        <>
          <p aria-live="polite">
            {visibles.length} entrenamientos disponibles
          </p>

          {visibles.length === 0 && (
            <p>No encontramos entrenamientos.</p>
          )}

          <div className="grid">
            {visibles.map(item => (
              <EntrenamientoCard key={item.id} item={item} />
            ))}
          </div>
        </>
      )}
    </>
  );
}
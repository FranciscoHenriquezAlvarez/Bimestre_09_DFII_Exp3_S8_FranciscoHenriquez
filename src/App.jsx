import { useEffect, useState } from 'react';
import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';
import PlanProvider from './context/PlanProvider';
import Inicio from './pages/Inicio';
import Entrenamientos from './pages/Entrenamientos';
import Detalle from './pages/Detalle';
import MiPlan from './pages/MiPlan';
import Progreso from './pages/Progreso';
import NotFound from './pages/NotFound';
import './App.css';

function AppContenido() {
  const [oscuro, setOscuro] = useState(
    () => localStorage.getItem('fitness-tema') === 'oscuro'
  );

  useEffect(() => {
    localStorage.setItem('fitness-tema', oscuro ? 'oscuro' : 'claro');
  }, [oscuro]);

  return (
    <PlanProvider>
      <div className={`app ${oscuro ? 'dark' : ''}`}>
        <a className="skip" href="#contenido">
          Saltar al contenido
        </a>

        <header>
          <NavLink className="brand" to="/">
            MUNDO<span>FITNESS</span>
          </NavLink>

          <nav aria-label="Navegación principal">
            <NavLink end to="/">
              Inicio
            </NavLink>

            <NavLink data-cy="nav-catalogo" to="/entrenamientos">
              Entrenamientos
            </NavLink>

            <NavLink data-cy="nav-plan" to="/mi-plan">
              Mi plan
            </NavLink>

            <NavLink data-cy="nav-progreso" to="/mi-progreso">
              Mi progreso
            </NavLink>
          </nav>

          <button
            type="button"
            className="secondary theme-toggle"
            data-cy="tema"
            aria-label={oscuro ? 'Modo claro' : 'Modo oscuro'}
            title={oscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            aria-pressed={oscuro}
            onClick={() => setOscuro(valor => !valor)}
          >
            {oscuro ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2" />
                <path d="M12 20v2" />
                <path d="M2 12h2" />
                <path d="M20 12h2" />
                <path d="m4.93 4.93 1.42 1.42" />
                <path d="m17.65 17.65 1.42 1.42" />
                <path d="m4.93 19.07 1.42-1.42" />
                <path d="m17.65 6.35 1.42-1.42" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20.9 13.35A9 9 0 0 1 10.65 3.1 9 9 0 1 0 20.9 13.35Z" />
              </svg>
            )}
          </button>
        </header>

        <main id="contenido">
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/entrenamientos" element={<Entrenamientos />} />
            <Route path="/entrenamientos/:id" element={<Detalle />} />
            <Route path="/mi-plan" element={<MiPlan />} />
            <Route path="/mi-progreso" element={<Progreso />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <footer>
          © 2026 MundoFitness · Todos los derechos reservados.
        </footer>
      </div>
    </PlanProvider>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppContenido />
    </BrowserRouter>
  );
}
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ApolloProvider } from '@apollo/client/react';
import { http, HttpResponse, graphql } from 'msw';
import { crearCliente } from './graphql/client';
import { worker } from './mocks/browser';
import App from './App';
import './index.css';

async function iniciar() {
  const base = import.meta.env.BASE_URL;
  const ruta = sessionStorage.getItem('fitness-ruta');

  if (ruta) {
    sessionStorage.removeItem('fitness-ruta');
    history.replaceState(null, '', base + ruta.slice(1));
  }

  await worker.start({
    onUnhandledRequest: 'bypass',
    serviceWorker: {
      url: `${base}mockServiceWorker.js`,
      options: {
        scope: base,
      },
    },
  });

  // Habilitar los manejadores de MSW exclusivamente para Cypress.
  if (import.meta.env.DEV && window.Cypress) {
    window.mundoFitnessMocks = {
      worker,
      http,
      HttpResponse,
      graphql,
    };
  }

  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <ApolloProvider client={crearCliente()}>
        <App />
      </ApolloProvider>
    </StrictMode>
  );
}

iniciar().catch(error => {
  document.getElementById('root').textContent =
    `No fue posible iniciar MundoFitness: ${error.message}`;
});
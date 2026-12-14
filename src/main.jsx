import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ApolloProvider } from '@apollo/client/react';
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
  await worker.start({ onUnhandledRequest: 'bypass', serviceWorker: { url: `${base}mockServiceWorker.js`, options: { scope: base } } });
  createRoot(document.getElementById('root')).render(<StrictMode><ApolloProvider client={crearCliente()}><App/></ApolloProvider></StrictMode>);
}
iniciar().catch(error => {
  document.getElementById('root').textContent = `No fue posible iniciar MundoFitness: ${error.message}`;
});

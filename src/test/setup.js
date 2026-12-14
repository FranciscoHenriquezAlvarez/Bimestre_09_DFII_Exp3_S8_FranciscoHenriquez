import '@testing-library/jest-dom';
import { server } from '../mocks/server';
import { limpiarCache } from '../services/entrenamientosService';

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => {
  server.resetHandlers();
  limpiarCache();
  localStorage.clear();
});
afterAll(() => server.close());

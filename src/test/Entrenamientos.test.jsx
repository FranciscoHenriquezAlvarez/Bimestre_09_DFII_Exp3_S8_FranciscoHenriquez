import {
  render,
  screen,
  act,
} from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Entrenamientos from '../pages/Entrenamientos';
import {
  obtenerEntrenamientos,
} from '../services/entrenamientosService';

// Simular el servicio REST para probar el componente de forma aislada.

jest.mock('../services/entrenamientosService', () => ({
  obtenerEntrenamientos: jest.fn(),
  limpiarCache: jest.fn(),
}));

// Verificar la protección frente a respuestas tardías.

test('Ignora una respuesta REST exitosa después de desmontar el catálogo', async () => {
  let resolverSolicitud;

  const solicitud = new Promise(resolve => {
    resolverSolicitud = resolve;
  });

  obtenerEntrenamientos.mockReturnValueOnce(solicitud);

  const vista = render(
    <MemoryRouter>
      <Entrenamientos />
    </MemoryRouter>
  );

  expect(
    screen.getByRole('status')
  ).toHaveTextContent('Cargando entrenamientos');

  expect(
    obtenerEntrenamientos
  ).toHaveBeenCalledTimes(1);

  const signal = obtenerEntrenamientos.mock.calls[0][0];

  expect(signal.aborted).toBe(false);

  vista.unmount();

  expect(signal.aborted).toBe(true);

  await act(async () => {
    resolverSolicitud([
      {
        id: '1',
        titulo: 'Cardio para principiantes',
        categoria: 'Cardio',
        duracion: 25,
        nivel: 'Principiante',
      },
    ]);

    await solicitud;
  });

  expect(vista.container).toBeEmptyDOMElement();
});
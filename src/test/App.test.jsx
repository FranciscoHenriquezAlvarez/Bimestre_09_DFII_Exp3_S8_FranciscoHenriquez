import {
  render,
  screen,
  fireEvent,
  within,
  waitFor,
  act,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ApolloProvider } from '@apollo/client/react';
import { http, HttpResponse, graphql } from 'msw';
import App from '../App';
import { crearCliente } from '../graphql/client';
import { server } from '../mocks/server';

// Funciones auxiliares para las pruebas de integración.

function abrir(ruta = '/') {
  window.history.replaceState(null, '', ruta);

  return render(
    <ApolloProvider client={crearCliente()}>
      <App />
    </ApolloProvider>
  );
}

function verificarIndicador(titulo, valor) {
  const encabezado = screen.getByRole('heading', {
    name: titulo,
  });

  const tarjeta = encabezado.closest('article');

  expect(
    within(tarjeta).getByText(String(valor), {
      exact: true,
    })
  ).toBeInTheDocument();
}

// Pruebas de navegación, búsqueda y filtrado.

test('Navega, filtra por categoría y busca por título', async () => {
  const user = userEvent.setup();

  abrir();

  await user.click(
    screen.getByRole('link', {
      name: /Explorar entrenamientos/,
    })
  );

  expect(
    await screen.findByText('12 entrenamientos disponibles')
  ).toBeInTheDocument();

  await user.selectOptions(
    screen.getByLabelText('Categoría'),
    'Cardio'
  );

  expect(
    screen.getByText('2 entrenamientos disponibles')
  ).toBeInTheDocument();

  await user.type(
    screen.getByLabelText('Buscar entrenamiento'),
    'resistencia'
  );

  expect(
    screen.getByText('1 entrenamientos disponibles')
  ).toBeInTheDocument();

  await user.type(
    screen.getByLabelText('Buscar entrenamiento'),
    'xyz'
  );

  expect(
    screen.getByText('No encontramos entrenamientos.')
  ).toBeInTheDocument();
});

// Pruebas de integración REST, GraphQL y planificación.

test('Consulta GraphQL, registra y completa una sesión', async () => {
  const user = userEvent.setup();

  abrir('/entrenamientos/1');

  expect(
    await screen.findByRole('heading', {
      name: 'Cardio para principiantes',
    })
  ).toBeInTheDocument();

  expect(
    screen.getByText('125 kcal estimadas')
  ).toBeInTheDocument();

  expect(
    screen.getByText(/Marcha activa/)
  ).toBeInTheDocument();

  fireEvent.change(
    screen.getByLabelText('Fecha del entrenamiento'),
    {
      target: {
        value: '2026-12-20',
      },
    }
  );

  await user.click(
    screen.getByRole('button', {
      name: 'Agregar a mi plan',
    })
  );

  expect(
    screen.getByText('Entrenamiento agregado al plan.')
  ).toBeInTheDocument();

  await user.click(
    screen.getByRole('link', {
      name: 'Ver mi plan',
    })
  );

  await user.click(
    screen.getByRole('button', {
      name: 'Completar',
    })
  );

  expect(
    screen.getByText(/Completado/)
  ).toBeInTheDocument();

  await user.click(
    screen.getByRole('link', {
      name: 'Mi progreso',
    })
  );

  verificarIndicador('Sesiones planificadas', 1);
  verificarIndicador('Completadas', 1);
  verificarIndicador('Minutos realizados', 25);
  verificarIndicador('Calorías estimadas', 125);

  expect(
    screen.getByText('100%')
  ).toBeInTheDocument();

  expect(
    screen.getByRole('progressbar', {
      name: 'Avance del plan',
    })
  ).toHaveAttribute('value', '100');
});

test('Recupera el plan persistido y permite revertir y eliminar', async () => {
  localStorage.setItem(
    'fitness-plan',
    JSON.stringify([
      {
        clave: 'a',
        titulo: 'Sesión',
        fecha: '2026-12-20',
        duracion: 25,
        calorias: 125,
        completado: true,
      },
    ])
  );

  const user = userEvent.setup();

  abrir('/mi-plan');

  await user.click(
    screen.getByRole('button', {
      name: 'Marcar pendiente',
    })
  );

  expect(
    screen.getByText(/Pendiente/)
  ).toBeInTheDocument();

  await user.click(
    screen.getByRole('button', {
      name: 'Eliminar',
    })
  );

  expect(
    screen.getByText(/Aún no tienes sesiones/)
  ).toBeInTheDocument();

  await user.click(
    screen.getByRole('link', {
      name: 'Mi progreso',
    })
  );

  verificarIndicador('Sesiones planificadas', 0);
  verificarIndicador('Completadas', 0);
  verificarIndicador('Minutos realizados', 0);
  verificarIndicador('Calorías estimadas', 0);

  expect(
    screen.getByText('0%')
  ).toBeInTheDocument();
});

test('Actualiza el progreso al completar y revertir múltiples sesiones', async () => {
  localStorage.setItem(
    'fitness-plan',
    JSON.stringify([
      {
        clave: 'a',
        titulo: 'Cardio para principiantes',
        fecha: '2026-12-20',
        duracion: 25,
        calorias: 125,
        completado: true,
      },
      {
        clave: 'b',
        titulo: 'Fuerza de tren superior',
        fecha: '2026-12-21',
        duracion: 35,
        calorias: 175,
        completado: false,
      },
    ])
  );

  const user = userEvent.setup();

  abrir('/mi-progreso');

  verificarIndicador('Sesiones planificadas', 2);
  verificarIndicador('Completadas', 1);
  verificarIndicador('Minutos realizados', 25);
  verificarIndicador('Calorías estimadas', 125);

  expect(
    screen.getByText('50%')
  ).toBeInTheDocument();

  await user.click(
    screen.getByRole('link', {
      name: 'Mi plan',
    })
  );

  await user.click(
    screen.getByRole('button', {
      name: 'Completar',
    })
  );

  await user.click(
    screen.getByRole('link', {
      name: 'Mi progreso',
    })
  );

  verificarIndicador('Sesiones planificadas', 2);
  verificarIndicador('Completadas', 2);
  verificarIndicador('Minutos realizados', 60);
  verificarIndicador('Calorías estimadas', 300);

  expect(
    screen.getByText('100%')
  ).toBeInTheDocument();

  await user.click(
    screen.getByRole('link', {
      name: 'Mi plan',
    })
  );

  const botones = screen.getAllByRole('button', {
    name: 'Marcar pendiente',
  });

  await user.click(botones[0]);
  await user.click(botones[1]);

  await user.click(
    screen.getByRole('link', {
      name: 'Mi progreso',
    })
  );

  verificarIndicador('Sesiones planificadas', 2);
  verificarIndicador('Completadas', 0);
  verificarIndicador('Minutos realizados', 0);
  verificarIndicador('Calorías estimadas', 0);

  expect(
    screen.getByText('0%')
  ).toBeInTheDocument();
});

test('Conserva los indicadores de progreso al remontar la aplicación', () => {
  localStorage.setItem(
    'fitness-plan',
    JSON.stringify([
      {
        clave: 'a',
        titulo: 'Cardio para principiantes',
        fecha: '2026-12-20',
        duracion: 25,
        calorias: 125,
        completado: true,
      },
    ])
  );

  const vista = abrir('/mi-progreso');

  verificarIndicador('Calorías estimadas', 125);

  vista.unmount();

  abrir('/mi-progreso');

  verificarIndicador('Sesiones planificadas', 1);
  verificarIndicador('Completadas', 1);
  verificarIndicador('Minutos realizados', 25);
  verificarIndicador('Calorías estimadas', 125);

  expect(
    screen.getByText('100%')
  ).toBeInTheDocument();
});

// Pruebas de personalización y persistencia del tema.

test('Cambia el tema y lo conserva al remontar', async () => {
  const user = userEvent.setup();
  const vista = abrir();

  await user.click(
    screen.getByRole('button', {
      name: 'Modo oscuro',
    })
  );

  expect(
    localStorage.getItem('fitness-tema')
  ).toBe('oscuro');

  vista.unmount();

  abrir();

  await user.click(
    screen.getByRole('button', {
      name: 'Modo claro',
    })
  );

  expect(
    localStorage.getItem('fitness-tema')
  ).toBe('claro');
});

// Pruebas de rutas y recursos inexistentes.

test('Muestra un entrenamiento inexistente', async () => {
  abrir('/entrenamientos/999');

  expect(
    await screen.findByText('Entrenamiento no encontrado')
  ).toBeInTheDocument();
});

test('Muestra una ruta inexistente', () => {
  abrir('/inexistente');

  expect(
    screen.getByText('404 · Página no encontrada')
  ).toBeInTheDocument();
});

// Pruebas de recuperación ante errores REST y GraphQL.

test('Recupera el catálogo después de un error REST', async () => {
  server.use(
    http.get('*/api/entrenamientos', () =>
      new HttpResponse(null, {
        status: 503,
      })
    )
  );

  abrir('/entrenamientos');

  expect(
    await screen.findByRole('alert')
  ).toHaveTextContent('Error HTTP 503');

  server.resetHandlers();

  await userEvent.setup().click(
    screen.getByRole('button', {
      name: 'Reintentar',
    })
  );

  expect(
    await screen.findByText('12 entrenamientos disponibles')
  ).toBeInTheDocument();
});

test('Recupera el detalle después de un error GraphQL', async () => {
  server.use(
    graphql.query('DetalleEntrenamiento', () =>
      HttpResponse.json({
        errors: [
          {
            message: 'Error simulado',
          },
        ],
      })
    )
  );

  abrir('/entrenamientos/1');

  expect(
    await screen.findByRole('alert')
  ).toHaveTextContent('No fue posible cargar el detalle.');

  server.resetHandlers();

  await userEvent.setup().click(
    screen.getByRole('button', {
      name: 'Reintentar',
    })
  );

  expect(
    await screen.findByRole('heading', {
      name: 'Cardio para principiantes',
    })
  ).toBeInTheDocument();
});

test('Mantiene el mensaje de error cuando falla nuevamente GraphQL', async () => {
  let solicitudes = 0;

  server.use(
    graphql.query('DetalleEntrenamiento', () => {
      solicitudes += 1;

      return HttpResponse.json({
        errors: [
          {
            message: 'Error persistente',
          },
        ],
      });
    })
  );

  abrir('/entrenamientos/1');

  expect(
    await screen.findByRole('alert')
  ).toHaveTextContent('No fue posible cargar el detalle.');

  await userEvent.setup().click(
    screen.getByRole('button', {
      name: 'Reintentar',
    })
  );

  await waitFor(() => {
    expect(solicitudes).toBeGreaterThanOrEqual(2);
  });

  expect(
    await screen.findByRole('alert')
  ).toHaveTextContent('No fue posible cargar el detalle.');
});

// Pruebas de cancelación durante el desmontaje.

test('Permite abandonar el catálogo durante una solicitud REST exitosa', async () => {
  let liberar;
  let iniciarSolicitud;

  const espera = new Promise(resolve => {
    liberar = resolve;
  });

  const iniciada = new Promise(resolve => {
    iniciarSolicitud = resolve;
  });

  server.use(
    http.get('*/api/entrenamientos', async () => {
      iniciarSolicitud();

      await espera;

      return HttpResponse.json([]);
    })
  );

  const vista = abrir('/entrenamientos');

  await iniciada;

  expect(
    screen.getByRole('status')
  ).toHaveTextContent('Cargando entrenamientos');

  vista.unmount();

  await act(async () => {
    liberar();

    await new Promise(resolve => {
      setTimeout(resolve, 50);
    });
  });

  expect(vista.container).toBeEmptyDOMElement();
});

test('Permite abandonar el catálogo durante una solicitud REST fallida', async () => {
  let liberar;
  let iniciarSolicitud;

  const espera = new Promise(resolve => {
    liberar = resolve;
  });

  const iniciada = new Promise(resolve => {
    iniciarSolicitud = resolve;
  });

  server.use(
    http.get('*/api/entrenamientos', async () => {
      iniciarSolicitud();

      await espera;

      return new HttpResponse(null, {
        status: 503,
      });
    })
  );

  const vista = abrir('/entrenamientos');

  await iniciada;

  expect(
    screen.getByRole('status')
  ).toHaveTextContent('Cargando entrenamientos');

  vista.unmount();

  await act(async () => {
    liberar();

    await new Promise(resolve => {
      setTimeout(resolve, 50);
    });
  });

  expect(vista.container).toBeEmptyDOMElement();
});
import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import {
  obtenerEntrenamientos,
  limpiarCache,
} from '../services/entrenamientosService';
import { leerPlan, calcularProgreso } from '../utils/plan';

// Pruebas del servicio REST.

test('Comparte solicitudes y reutiliza el catálogo', async () => {
  const [a, b] = await Promise.all([
    obtenerEntrenamientos(),
    obtenerEntrenamientos(),
  ]);

  expect(a).toHaveLength(12);
  expect(a).toBe(b);
  expect(await obtenerEntrenamientos()).toBe(a);

  limpiarCache();

  expect(await obtenerEntrenamientos()).not.toBe(a);
});

test('Rechaza una solicitud cancelada previamente', async () => {
  const controller = new AbortController();

  controller.abort();

  await expect(
    obtenerEntrenamientos(controller.signal)
  ).rejects.toHaveProperty('name', 'AbortError');
});

test('Rechaza una solicitud cancelada durante la espera', async () => {
  const controller = new AbortController();
  const solicitud = obtenerEntrenamientos(controller.signal);

  controller.abort();

  await expect(solicitud).rejects.toHaveProperty(
    'name',
    'AbortError'
  );
});

test('Rechaza una respuesta REST con formato inesperado', async () => {
  server.use(
    http.get('*/api/entrenamientos', () =>
      HttpResponse.json({ error: true })
    )
  );

  await expect(obtenerEntrenamientos()).rejects.toThrow(
    'Respuesta inválida'
  );
});

// Pruebas de recuperación del plan almacenado.

test('Devuelve un plan vacío cuando no existen datos almacenados', () => {
  localStorage.removeItem('fitness-plan');

  expect(leerPlan()).toEqual([]);
});

test('Recupera un plan almacenado correctamente', () => {
  const plan = [
    {
      clave: 'a',
      titulo: 'Cardio para principiantes',
      fecha: '2026-12-20',
      duracion: 25,
      calorias: 125,
      completado: true,
    },
  ];

  localStorage.setItem('fitness-plan', JSON.stringify(plan));

  expect(leerPlan()).toEqual(plan);
});

test('Recupera un plan vacío cuando el JSON es inválido', () => {
  localStorage.setItem('fitness-plan', '{');

  expect(leerPlan()).toEqual([]);
});

test('Recupera un plan vacío cuando los datos no son un arreglo', () => {
  localStorage.setItem('fitness-plan', '{}');

  expect(leerPlan()).toEqual([]);
});

// Pruebas del cálculo de progreso.

test('Calcula el progreso de un plan vacío', () => {
  expect(calcularProgreso([])).toEqual({
    total: 0,
    completos: 0,
    minutos: 0,
    calorias: 0,
    porcentaje: 0,
  });
});

test('Calcula el progreso cuando todas las sesiones están pendientes', () => {
  const plan = [
    {
      completado: false,
      duracion: 25,
      calorias: 125,
    },
    {
      completado: false,
      duracion: 35,
      calorias: 175,
    },
  ];

  expect(calcularProgreso(plan)).toEqual({
    total: 2,
    completos: 0,
    minutos: 0,
    calorias: 0,
    porcentaje: 0,
  });
});

test('Calcula el progreso cuando una sesión está completada', () => {
  const plan = [
    {
      completado: true,
      duracion: 25,
      calorias: 125,
    },
    {
      completado: false,
      duracion: 35,
      calorias: 175,
    },
  ];

  expect(calcularProgreso(plan)).toEqual({
    total: 2,
    completos: 1,
    minutos: 25,
    calorias: 125,
    porcentaje: 50,
  });
});

test('Acumula minutos y calorías de todas las sesiones completadas', () => {
  const plan = [
    {
      completado: true,
      duracion: 25,
      calorias: 125,
    },
    {
      completado: true,
      duracion: 35,
      calorias: 175,
    },
  ];

  expect(calcularProgreso(plan)).toEqual({
    total: 2,
    completos: 2,
    minutos: 60,
    calorias: 300,
    porcentaje: 100,
  });
});

test('Excluye minutos y calorías de las sesiones pendientes', () => {
  const plan = [
    {
      completado: false,
      duracion: 25,
      calorias: 125,
    },
    {
      completado: true,
      duracion: 35,
      calorias: 175,
    },
  ];

  expect(calcularProgreso(plan)).toEqual({
    total: 2,
    completos: 1,
    minutos: 35,
    calorias: 175,
    porcentaje: 50,
  });
});

test('Admite entrenamientos antiguos sin información de calorías', () => {
  const plan = [
    {
      completado: true,
      duracion: 25,
    },
    {
      completado: false,
      duracion: 20,
    },
  ];

  expect(calcularProgreso(plan)).toEqual({
    total: 2,
    completos: 1,
    minutos: 25,
    calorias: 0,
    porcentaje: 50,
  });
});

test('Admite sesiones con calorías nulas', () => {
  const plan = [
    {
      completado: true,
      duracion: 25,
      calorias: null,
    },
  ];

  expect(calcularProgreso(plan)).toEqual({
    total: 1,
    completos: 1,
    minutos: 25,
    calorias: 0,
    porcentaje: 100,
  });
});

test('Redondea correctamente el porcentaje de avance', () => {
  const plan = [
    {
      completado: true,
      duracion: 25,
      calorias: 125,
    },
    {
      completado: true,
      duracion: 35,
      calorias: 175,
    },
    {
      completado: false,
      duracion: 20,
      calorias: 100,
    },
  ];

  expect(calcularProgreso(plan)).toEqual({
    total: 3,
    completos: 2,
    minutos: 60,
    calorias: 300,
    porcentaje: 67,
  });
});
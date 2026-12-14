import { http, HttpResponse, graphql } from 'msw';
import { entrenamientos } from '../data/entrenamientos';

export const handlers = [
  http.get('*/api/entrenamientos', () => HttpResponse.json(entrenamientos.map(({ id, titulo, categoria, duracion, nivel }) => ({ id, titulo, categoria, duracion, nivel })))),
  graphql.query('DetalleEntrenamiento', ({ variables }) => {
    const entrenamiento = entrenamientos.find(item => item.id === variables.id);
    return HttpResponse.json({ data: { entrenamiento: entrenamiento ?? null } });
  }),
];

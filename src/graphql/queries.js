import { gql } from '@apollo/client';
export const DETALLE = gql`
  query DetalleEntrenamiento($id: ID!) {
    entrenamiento(id: $id) {
      id titulo categoria duracion nivel descripcion calorias
      ejercicios { nombre repeticiones }
    }
  }
`;

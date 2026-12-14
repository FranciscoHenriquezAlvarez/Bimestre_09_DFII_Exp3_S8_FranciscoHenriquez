const url = () => new URL(
  'api/entrenamientos',
  new URL(import.meta.env.BASE_URL, window.location.origin)
).href;

let cache;
let pendiente;

export function limpiarCache() {
  cache = undefined;
}

export async function obtenerEntrenamientos(signal) {
  if (signal?.aborted) {
    throw new DOMException('Solicitud cancelada', 'AbortError');
  }

  if (cache) return cache;

  if (!pendiente) {
    pendiente = (async () => {
      const respuesta = await fetch(url());

      if (!respuesta.ok) {
        throw new Error(`Error HTTP ${respuesta.status}`);
      }

      const datos = await respuesta.json();

      if (!Array.isArray(datos)) {
        throw new Error('Respuesta inválida');
      }

      cache = datos;

      return datos;
    })().finally(() => {
      pendiente = undefined;
    });
  }

  const datos = await pendiente;

  if (signal?.aborted) {
    throw new DOMException('Solicitud cancelada', 'AbortError');
  }

  return datos;
}
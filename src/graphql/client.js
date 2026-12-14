import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client';

export function crearCliente() {
  return new ApolloClient({
    link: new HttpLink({
      uri: new URL(
        'graphql',
        new URL(import.meta.env.BASE_URL, window.location.origin)
      ).href,
    }),
    cache: new InMemoryCache(),
  });
}
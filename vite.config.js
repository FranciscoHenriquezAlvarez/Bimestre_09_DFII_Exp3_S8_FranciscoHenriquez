import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ command }) => ({
  plugins: [react()],

  // Configurar la ruta base para desarrollo y GitHub Pages.
  base: command === 'build'
    ? '/Bimestre_09_DFII_Exp3_S8_FranciscoHenriquez/'
    : '/',

  // Separar las principales dependencias en bloques independientes.
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'vendor-react',
              test: /node_modules\/(react|react-dom|scheduler)\//,
            },
            {
              name: 'vendor-router',
              test: /node_modules\/(react-router|react-router-dom)\//,
            },
            {
              name: 'vendor-apollo',
              test: /node_modules\/@apollo\/client\//,
            },
            {
              name: 'vendor-graphql',
              test: /node_modules\/graphql\//,
            },
            {
              name: 'vendor-rxjs',
              test: /node_modules\/rxjs\//,
            },
            {
              name: 'vendor-msw',
              test: /node_modules\/msw\//,
            },
          ],
        },
      },
    },
  },
}));
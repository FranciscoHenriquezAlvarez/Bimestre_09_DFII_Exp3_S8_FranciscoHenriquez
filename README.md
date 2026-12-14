# MundoFitness · Semana 08

Francisco Henríquez — Desarrollo Frontend II (PFY2202), Experiencia 3, Forma B.

Aplicación React/Vite para consultar entrenamientos, registrar sesiones con fecha y seguir el progreso personal. Los datos son ficticios, no recomendaciones médicas. No requiere backend externo: MSW intercepta REST y GraphQL. Apollo Client mantiene la caché de detalles; el servicio REST comparte solicitudes y conserva respuestas correctas. El plan y el tema se guardan en LocalStorage del navegador.

## Integración con el proyecto existente

Este ZIP contiene los archivos fuente y las configuraciones completas, no `node_modules`, ni un lockfile fabricado, ni el worker de otra versión. Conserva el `package-lock.json` y `public/mockServiceWorker.js` que ya generaste en Semana 08. Desde el proyecto existente, después de extraer el ZIP en una carpeta separada, ejecuta `bash /ruta/extraida/MundoFitness_Semana08/copiar.sh`. El script copia los archivos de esta entrega, elimina únicamente las tres pruebas temporales conocidas y respalda previamente los archivos existentes que reemplaza. No modifica el repositorio remoto.

Después ejecuta `npm install` para sincronizar el lockfile si fuera necesario. Si no existe el worker, ejecuta `npx msw init public/ --save`. Para una instalación desde cero, estos mismos comandos generan los archivos correspondientes. Node 24.21.0 y npm 11.19.0 son el entorno validado previamente por el estudiante.

## Ejecución y verificación

Terminal 1: `npm run dev -- --port 5173 --strictPort` (si ya está activo el servidor del mismo proyecto, no lo inicies otra vez).

Terminal 2:

```bash
npm run lint -- --max-warnings=0
npm test
npm run test:coverage
npm run test:e2e
npm audit
npm audit --omit=dev
npm run build
```

Cypress utiliza Chrome instalado en WSL. El informe de cobertura está en `coverage/index.html`. El umbral global configurado es 95% para sentencias, ramas, funciones y líneas. Se excluyen únicamente infraestructura de pruebas y arranque del navegador (verificado por E2E); no se excluyen páginas ni servicios. Los overrides de glob 15.0.3 y minimatch 11.0.12 se conservan de la validación anterior.

## Arquitectura

- `src/data`: catálogo ficticio de 12 sesiones, seis categorías.
- `src/mocks`: respuestas REST y GraphQL, worker de navegador y servidor de pruebas.
- `src/graphql`: cliente Apollo y consulta de detalle.
- `src/services`: consumo REST, caché, solicitudes compartidas y cancelación de consumo.
- `src/context`, `src/utils`: plan personal y cálculo del progreso.
- `src/pages`, `src/components`: interfaz, filtros, detalle, plan, progreso y 404.
- `src/test`: pruebas Jest/RTL con MSW y cobertura Babel/Istanbul.
- `cypress/e2e`: ocho flujos E2E con selectores data-cy.

## Matriz de verificación académica

| Criterio | Implementación | Evidencia pendiente |
|---|---|---|
| Frontend (20) | Catálogo REST, detalle GraphQL, registro y seguimiento | Revisión visual y funcional |
| Jest (10) | Configuración y suites | Salida de npm test |
| RTL (10) | Interacciones y flujos de datos con MSW | Salida de npm test |
| Cobertura (25) | Umbral 95%; rúbrica CL 90%, consigna 70% Stmts/Funcs/Lines | Informe real de cobertura |
| Cypress (10) | Configuración Chrome | Salida de npm run test:e2e |
| E2E (25) | Ocho casos: catálogo, filtro, búsqueda, detalle, persistencia, progreso, eliminación, tema | Resultados reales |

La guía también exige calidad de código: ESLint personalizado, corrección al guardar y validación estricta. No se incluyen evidencias inventadas. Guarda las capturas reales en `evidencias/`.

## Publicación

Repositorio acordado: https://github.com/FranciscoHenriquezAlvarez/Bimestre_09_DFII_Exp3_S8_FranciscoHenriquez

La consigna indica un patrón de nombre distinto; se conserva el repositorio acordado con el estudiante. Vite usa la base de ese repositorio al compilar; `public/404.html` restaura las rutas internas en GitHub Pages. Tras verificar y subir el código, `npm run deploy` publica dist en gh-pages; configura GitHub Pages para esa rama. No ejecutar la publicación hasta aprobar las verificaciones.

## Estado de esta entrega

Código preparado para integración. El entorno de creación no tiene acceso al registro npm, por lo que no se han ejecutado aquí las pruebas, la compilación ni la auditoría de esta versión completa. Los resultados anteriores del componente temporal no acreditan los resultados de MundoFitness. Si falla un comando, corregir la causa antes de publicar.

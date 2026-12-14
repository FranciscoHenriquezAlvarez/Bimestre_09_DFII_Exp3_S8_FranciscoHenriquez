# 🏋️ MundoFitness — Seguimiento de entrenamientos | Semana 08

**Francisco Henríquez — PFY2202 — Experiencia 3**

Actividad sumativa: **Desarrollando componentes frontend con calidad en el código.**

Aplicación web desarrollada con **React y Vite** que permite explorar entrenamientos, planificar sesiones de ejercicio y realizar un seguimiento del progreso mediante una interfaz intuitiva, moderna y adaptable a diferentes dispositivos.

El proyecto integra una **API REST simulada mediante Mock Service Worker (MSW)** para consultar entrenamientos y un **servicio GraphQL simulado**, utilizando **Apollo Client**, para obtener información detallada de ejercicios, repeticiones y calorías estimadas.

Se aplican las técnicas de desarrollo, integración de servicios, pruebas automatizadas y calidad de código trabajadas durante las experiencias anteriores, incorporando pruebas de recuperación ante errores e integración continua mediante GitHub Actions.

## 🌐 Repositorio y publicación

**Aplicación publicada en GitHub Pages (funcionamiento verificado manualmente):**

https://franciscohenriquezalvarez.github.io/Bimestre_09_DFII_Exp3_S8_FranciscoHenriquez/

**Repositorio GitHub:**

https://github.com/FranciscoHenriquezAlvarez/Bimestre_09_DFII_Exp3_S8_FranciscoHenriquez

## Características principales

- Exploración de 12 entrenamientos distribuidos en seis categorías.
- Búsqueda de entrenamientos por nombre.
- Filtrado de entrenamientos por categoría.
- Visualización de duración, categoría y nivel de dificultad.
- Consulta de información detallada mediante GraphQL.
- Visualización de ejercicios, series, repeticiones y calorías estimadas.
- Planificación de sesiones mediante selección de fechas.
- Registro de entrenamientos pendientes y completados.
- Posibilidad de revertir y eliminar sesiones planificadas.
- Seguimiento de sesiones planificadas y completadas.
- Cálculo de minutos realizados y calorías estimadas acumuladas.
- Visualización del porcentaje de avance mediante una barra de progreso.
- Persistencia del plan de entrenamiento mediante localStorage.
- Navegación entre páginas mediante React Router.
- Gestión de estados de carga, error y ausencia de resultados.
- Recuperación ante errores de los servicios REST y GraphQL.
- Optimización de solicitudes REST mediante caché en memoria.
- Gestión de solicitudes mediante AbortController.
- Cambio entre modo claro y oscuro mediante iconos de sol y luna.
- Persistencia de la preferencia de tema.
- Diseño adaptable a computadores, tabletas y dispositivos móviles.
- Manejo de rutas inexistentes mediante una página 404.
- Pruebas automatizadas mediante Jest, React Testing Library y Cypress.
- Análisis estático del código mediante ESLint.
- Auditoría de seguridad de dependencias.
- Integración continua mediante GitHub Actions.
- Publicación en GitHub Pages mediante `gh-pages`.

## Tecnologías utilizadas

- **HTML5:** estructura semántica de la aplicación.
- **React 19:** desarrollo de componentes e interfaces de usuario.
- **Vite 8.4.2:** entorno de desarrollo y compilación.
- **JavaScript:** lógica y funcionalidades de la aplicación.
- **CSS3:** estilos, temas y diseño adaptable.
- **React Router y React Router DOM:** navegación y gestión de rutas.
- **React Context:** administración del estado compartido del plan de entrenamiento.
- **localStorage:** persistencia de sesiones y preferencias del usuario.
- **Mock Service Worker (MSW):** simulación de servicios REST y GraphQL.
- **Fetch API:** realización de solicitudes HTTP.
- **GraphQL:** consultas estructuradas de información detallada.
- **Apollo Client 4:** ejecución de consultas GraphQL y gestión de caché.
- **Jest 30.5.2:** ejecución de pruebas automatizadas y medición de cobertura.
- **Babel y jsdom:** transformación de JSX y entorno de pruebas DOM.
- **React Testing Library:** pruebas de componentes e interacciones.
- **Cypress 16.5.1:** pruebas de extremo a extremo en Google Chrome.
- **ESLint:** análisis estático y verificación de calidad del código.
- **Git y GitHub:** control de versiones y alojamiento del repositorio.
- **GitHub Actions:** automatización de validaciones técnicas.
- **gh-pages:** publicación de la aplicación en GitHub Pages.

## Requisitos previos

Para ejecutar el proyecto se recomienda contar con:

- Node.js 24.21.0, versión utilizada durante el desarrollo y la integración continua.
- npm.
- Git.
- Un navegador web moderno.
- Google Chrome para ejecutar las pruebas Cypress configuradas en el proyecto.

## Instalación y ejecución

**1. Clonar el repositorio**

```bash
git clone https://github.com/FranciscoHenriquezAlvarez/Bimestre_09_DFII_Exp3_S8_FranciscoHenriquez.git
```

**2. Acceder al directorio del proyecto**

```bash
cd Bimestre_09_DFII_Exp3_S8_FranciscoHenriquez
```

**3. Instalar las dependencias**

```bash
npm ci
```

**4. Iniciar el entorno de desarrollo**

```bash
npm run dev
```

La aplicación estará disponible en la dirección local indicada por Vite, habitualmente:

```text
http://localhost:5173/
```

El proyecto incluye el archivo `public/mockServiceWorker.js`, necesario para el funcionamiento de Mock Service Worker.

No se requiere instalar un servidor backend ni configurar una base de datos externa, debido a que los servicios REST y GraphQL utilizan datos simulados.

### Vista previa de producción

Para generar los archivos de producción:

```bash
npm run build
```

Para ejecutar una vista previa utilizando la ruta base de publicación:

```bash
npm run preview -- --host localhost --port 4173 --strictPort --base /Bimestre_09_DFII_Exp3_S8_FranciscoHenriquez/
```

La aplicación estará disponible en:

```text
http://localhost:4173/Bimestre_09_DFII_Exp3_S8_FranciscoHenriquez/
```

### Publicación en GitHub Pages

Para publicar la aplicación:

```bash
npm run deploy
```

Este comando ejecuta automáticamente:

1. `predeploy`, que genera los archivos de producción mediante `npm run build`.
2. `deploy`, que publica la carpeta `dist` utilizando `gh-pages`.

La publicación utiliza la rama `gh-pages` y la carpeta raíz `/(root)`.

El despliegue de Semana 08 finalizó con el mensaje `Published`, sin errores de compilación, y se confirmó manualmente el funcionamiento de la aplicación publicada.

## Estructura del proyecto

```text
.github/
└── workflows/
    └── calidad.yml

.vscode/
└── settings.json

evidencias/
├── 01-eslint.txt
├── 02-jest.txt
├── 03-cobertura.txt
├── 04-cypress.txt
├── 05-auditoria.txt
├── 06-auditoria-produccion.txt
├── 07-build.txt
├── 08_Inicio_Edge_Chrome.png
├── 09_Catalogo_REST.png
├── 10_Detalle_GraphQL.png
├── 11_Mi_Plan.png
├── 12_Mi_Progreso.png
├── 13_Modo_Oscuro.png
├── 14_Responsividad_Tablet.png
├── 15_Responsividad_Movil.png
├── 16_Pagina_404.png
├── 17_Pruebas_Jest.png
├── 18_Cobertura_Jest.png
├── 19_Informe_Cobertura_HTML.png
├── 20_Cypress_E2E.png
├── 21_ESLint.png
├── 22_Auditoria.png
├── 23_Build.png
├── 24_GitHub_Actions.png
└── README.md

cypress/
├── e2e/
│   ├── mundofitness.cy.js
│   └── recuperacion.cy.js
└── support/
    └── e2e.js

public/
├── 404.html
├── favicon.svg
└── mockServiceWorker.js

src/
├── components/
│   └── EntrenamientoCard.jsx
├── context/
│   ├── PlanProvider.jsx
│   └── plan.js
├── data/
│   └── entrenamientos.js
├── graphql/
│   ├── client.js
│   └── queries.js
├── mocks/
│   ├── browser.js
│   ├── handlers.js
│   └── server.js
├── pages/
│   ├── Inicio.jsx
│   ├── Entrenamientos.jsx
│   ├── Detalle.jsx
│   ├── MiPlan.jsx
│   ├── Progreso.jsx
│   └── NotFound.jsx
├── services/
│   └── entrenamientosService.js
├── test/
│   ├── App.test.jsx
│   ├── Entrenamientos.test.jsx
│   ├── servicio.test.js
│   ├── polyfills.cjs
│   ├── setup.js
│   └── styleMock.cjs
├── utils/
│   └── plan.js
├── App.css
├── App.jsx
├── index.css
└── main.jsx

index.html
package.json
package-lock.json
babel.config.cjs
jest.config.cjs
cypress.config.js
eslint.config.js
.gitignore
vite.config.js
README.md
```

### Organización

- **.github/workflows:** configuración de integración continua mediante GitHub Actions.
- **.vscode:** configuración del editor y correcciones automáticas mediante ESLint.
- **evidencias:** capturas y registros de las validaciones funcionales y técnicas.
- **cypress:** configuración y pruebas de extremo a extremo.
- **public:** archivos estáticos y recursos para GitHub Pages y MSW.
- **components:** componentes reutilizables de la interfaz.
- **context:** administración del estado compartido del plan de entrenamiento.
- **data:** información simulada de los entrenamientos.
- **graphql:** configuración de Apollo Client y consultas GraphQL.
- **mocks:** configuración y controladores de los servicios simulados.
- **pages:** componentes correspondientes a las distintas páginas.
- **services:** funciones de comunicación con la API REST.
- **test:** configuración y pruebas automatizadas.
- **utils:** funciones auxiliares de persistencia y cálculo del progreso.
- **App.jsx:** configuración general de la aplicación, navegación y temas.
- **App.css:** estilos de los componentes y páginas.
- **index.css:** estilos globales.
- **main.jsx:** punto de entrada de React.
- **vite.config.js:** configuración de Vite, ruta base y división del código de producción.

## API REST simulada

La aplicación utiliza Mock Service Worker para interceptar solicitudes HTTP y proporcionar respuestas basadas en datos ficticios.

### Consultar entrenamientos

```http
GET /api/entrenamientos
```

Obtiene el listado de entrenamientos disponibles.

Cada entrenamiento incluye:

- Identificador.
- Título.
- Categoría.
- Duración.
- Nivel de dificultad.

### Entrenamientos disponibles

| Entrenamiento | Categoría | Duración |
| --- | --- | ---: |
| Cardio para principiantes | Cardio | 25 min |
| Cardio de resistencia | Cardio | 40 min |
| Fuerza de tren superior | Fuerza | 35 min |
| Fuerza de tren inferior | Fuerza | 40 min |
| HIIT para principiantes | HIIT | 20 min |
| HIIT avanzado | HIIT | 30 min |
| Flexibilidad corporal | Flexibilidad | 25 min |
| Movilidad articular | Flexibilidad | 20 min |
| Entrenamiento funcional básico | Funcional | 30 min |
| Circuito funcional completo | Funcional | 45 min |
| Fortalecimiento abdominal | Core | 20 min |
| Estabilidad y equilibrio | Core | 25 min |

La información se obtiene dinámicamente mediante la API REST simulada y puede filtrarse por nombre y categoría.

En GitHub Pages, el endpoint utiliza la ruta base del repositorio para mantener la compatibilidad con el alojamiento.

## Servicio GraphQL simulado

La aplicación utiliza Apollo Client para ejecutar consultas GraphQL y obtener información detallada de los entrenamientos.

Mock Service Worker intercepta las consultas y proporciona respuestas simuladas.

### Consultar detalle de entrenamiento

**Operación:** `DetalleEntrenamiento`

**Endpoint:**

```http
POST /graphql
```

La consulta utiliza el identificador del entrenamiento seleccionado para recuperar su información individual.

Los datos presentados incluyen:

- Identificador.
- Título.
- Descripción.
- Categoría.
- Duración.
- Nivel de dificultad.
- Calorías estimadas.
- Ejercicios específicos.
- Series y repeticiones.

La definición de la consulta se encuentra en `src/graphql/queries.js` y la configuración de Apollo Client en `src/graphql/client.js`.

Por ejemplo, el entrenamiento **Cardio para principiantes** presenta:

| Ejercicio | Series | Repeticiones |
| --- | ---: | ---: |
| Marcha activa | 3 | 10 |
| Saltos suaves | 3 | 12 |

Duración: 25 minutos.

Calorías estimadas: 125 kcal.

Los valores corresponden a datos simulados y orientativos, no a mediciones fisiológicas reales.

## Gestión de solicitudes

La comunicación con los servicios REST y GraphQL contempla diferentes situaciones:

- **Carga:** se informa al usuario mientras se procesa una solicitud.
- **Consulta exitosa:** se presentan los datos obtenidos.
- **Error:** se muestra un mensaje y una opción para reintentar.
- **Sin resultados:** se informa cuando la búsqueda o el filtro no encuentra entrenamientos.
- **Entrenamiento inexistente:** se informa cuando el identificador solicitado no corresponde a un entrenamiento disponible.
- **Recuperación:** se permite restablecer la consulta después de un error.

El servicio REST utiliza una caché en memoria para reutilizar información previamente consultada y compartir solicitudes concurrentes.

Mediante `AbortController` se controla la cancelación lógica de las consultas de cada consumidor y se evitan actualizaciones de componentes desmontados, sin interrumpir innecesariamente una solicitud compartida.

Apollo Client administra las consultas GraphQL y su caché de resultados mediante `InMemoryCache`.

## Planificación y seguimiento de entrenamientos

La aplicación permite seleccionar una fecha y agregar un entrenamiento al plan personal.

Cada sesión registrada conserva la información del entrenamiento, la fecha seleccionada, un identificador individual y su estado de realización.

### Gestión del plan

El usuario puede:

- Agregar entrenamientos al plan.
- Consultar las sesiones registradas.
- Marcar una sesión como completada.
- Revertir una sesión completada a pendiente.
- Eliminar una sesión.
- Conservar el plan después de recargar la aplicación.

El estado compartido se administra mediante React Context y se almacena en `localStorage`.

### Indicadores de progreso

La sección Mi progreso presenta:

| Indicador | Descripción |
| --- | --- |
| Sesiones planificadas | Cantidad total de sesiones registradas. |
| Completadas | Cantidad de sesiones marcadas como completadas. |
| Minutos realizados | Suma de la duración de las sesiones completadas. |
| Calorías estimadas | Suma de las calorías estimadas de las sesiones completadas. |
| Avance del plan | Porcentaje de sesiones completadas respecto del total planificado. |

El porcentaje de avance se calcula mediante:

```text
Avance (%) = (Sesiones completadas / Sesiones planificadas) × 100
```

Cuando no existen sesiones planificadas, el avance corresponde a 0 %.

Las sesiones pendientes no aportan minutos realizados ni calorías acumuladas.

## Interfaz y navegación

La aplicación dispone de las siguientes secciones:

| Sección | Ruta | Descripción |
| --- | --- | --- |
| Inicio | `/` | Presentación de MundoFitness y acceso al catálogo. |
| Entrenamientos | `/entrenamientos` | Catálogo REST, búsqueda y filtrado. |
| Detalle | `/entrenamientos/:id` | Información GraphQL y planificación de sesiones. |
| Mi plan | `/mi-plan` | Administración de entrenamientos registrados. |
| Mi progreso | `/mi-progreso` | Indicadores y porcentaje de avance. |
| Página no encontrada | `*` | Manejo de rutas inexistentes. |

El encabezado incluye un selector de tema claro y oscuro mediante iconos de sol y luna, con etiquetas accesibles y persistencia de la preferencia del usuario.

La aplicación incorpora etiquetas asociadas a los campos de formulario, navegación semántica y mensajes de estado para facilitar la interacción.

La configuración de `BrowserRouter`, junto con el archivo `public/404.html`, permite recuperar rutas internas al acceder directamente o recargar páginas en GitHub Pages.

## Calidad del código — ESLint

El proyecto utiliza ESLint mediante configuración plana en `eslint.config.js`.

Se incorporan reglas para mantener consistencia y buenas prácticas:

| Regla | Propósito |
| --- | --- |
| `indent` | Indentación de dos espacios. |
| `quotes` | Uso consistente de comillas simples. |
| `semi` | Uso de punto y coma. |
| `capitalized-comments` | Comentarios iniciados con mayúscula. |
| `no-unused-vars` | Detección de variables no utilizadas. |
| `no-console` | Control de mensajes de consola. |
| `eqeqeq` | Uso de comparaciones estrictas. |
| `prefer-const` | Preferencia por constantes cuando no existe reasignación. |
| `no-var` | Evitar declaraciones mediante `var`. |

También se incluyen las reglas correspondientes a React Hooks y React Refresh.

La configuración contempla los entornos de navegador, Node.js, Jest y Cypress.

Visual Studio Code dispone de una configuración para validar JavaScript y JSX y aplicar correcciones de ESLint al guardar.

### Ejecución

```bash
npm run lint -- --max-warnings=0
```

**Resultado final: 0 errores y 0 advertencias.**

## Pruebas automatizadas — Semana 08

Se implementan pruebas mediante Jest y React Testing Library para verificar servicios, funciones auxiliares, componentes, navegación, persistencia e integración de datos.

MSW utiliza `setupServer` en Jest y `setupWorker` en el navegador.

El servidor de pruebas rechaza solicitudes no interceptadas, restablece los handlers después de cada prueba y se cierra al finalizar.

También se restablecen la caché REST y el almacenamiento local para mantener la independencia entre los escenarios.

| Suite | Escenarios | Aprobadas |
| --- | --- | ---: |
| `servicio.test.js` | Caché REST, solicitudes concurrentes, cancelación, respuestas inválidas, persistencia y cálculo del progreso. | 16 |
| `App.test.jsx` | Navegación, búsqueda, filtros, consultas GraphQL, errores, recuperación, planificación, persistencia y progreso. | 13 |
| `Entrenamientos.test.jsx` | Comportamiento de solicitudes al desmontar el componente. | 1 |
| **Total** | **3 suites** | **30** |

### Ejecución

```bash
npm run test
```

Para ejecutar las pruebas y generar el informe de cobertura:

```bash
npm run test:coverage
```

### Resultados de cobertura

| Indicador | Elementos cubiertos | Cobertura final | Mínimo actividad | Umbral configurado |
| --- | ---: | ---: | ---: | ---: |
| Statements | 122/122 | **100 %** | 70 % | 95 % |
| Branches | 59/59 | **100 %** | No especificado | 95 % |
| Functions | 58/58 | **100 %** | 70 % | 95 % |
| Lines | 101/101 | **100 %** | 70 % | 95 % |

Resultado final registrado el 13 de diciembre de 2026:

- 3 suites aprobadas.
- 30 pruebas aprobadas.
- 0 pruebas fallidas.
- 100 % de cobertura en los cuatro indicadores.
- 100 % de cobertura en cada archivo incluido en la medición.

Se supera el mínimo del 70 % exigido por la actividad y el objetivo del 90 % correspondiente al nivel Completamente Logrado de la rúbrica.

El umbral automático de Jest se establece en 95 % para los cuatro indicadores, incluyendo Branches.

Se excluyen los archivos del directorio `src/test/`, así como `src/main.jsx` y `src/mocks/browser.js`, correspondientes al arranque de la aplicación y la inicialización del worker en el navegador. Estos mecanismos se ejercitan indirectamente mediante las pruebas E2E.

Los porcentajes corresponden al alcance de medición configurado y no a la totalidad de los archivos del repositorio.

El informe HTML se genera en:

```text
coverage/lcov-report/index.html
```

## Pruebas E2E — Cypress

Las pruebas de extremo a extremo verifican el funcionamiento de la aplicación desde la perspectiva del usuario.

Se utiliza el frontend real, Google Chrome y las respuestas REST y GraphQL simuladas mediante MSW, sin requerir un backend externo.

Las pruebas utilizan selectores `data-cy` para reducir la dependencia de los estilos y la estructura visual de los componentes.

### Ejecución

En una primera terminal:

```bash
npm run dev -- --host localhost --port 5173 --strictPort
```

En una segunda terminal, desde la raíz del proyecto:

```bash
npm run test:e2e
```

El comando ejecuta Cypress en Google Chrome mediante el modo headless.

### Escenarios evaluados

| Caso | Resultado |
| --- | --- |
| Explorar el catálogo REST. | Aprobado |
| Filtrar entrenamientos por categoría. | Aprobado |
| Buscar entrenamientos y mostrar resultados vacíos. | Aprobado |
| Consultar el detalle GraphQL. | Aprobado |
| Registrar y conservar una sesión. | Aprobado |
| Completar una sesión y consultar el progreso. | Aprobado |
| Eliminar una sesión del plan. | Aprobado |
| Conservar el tema oscuro y volver al claro. | Aprobado |
| Revertir una sesión completada a pendiente. | Aprobado |
| Calcular el progreso de múltiples sesiones. | Aprobado |
| Recuperar el catálogo después de un error REST. | Aprobado |
| Recuperar el detalle después de un error GraphQL. | Aprobado |
| **Total** | **12 de 12 aprobadas** |

### Resultados por archivo

| Archivo | Pruebas | Aprobadas | Fallidas |
| --- | ---: | ---: | ---: |
| `mundofitness.cy.js` | 10 | 10 | 0 |
| `recuperacion.cy.js` | 2 | 2 | 0 |
| **Total** | **12** | **12** | **0** |

La ejecución final registró una duración aproximada de 12 segundos para los escenarios evaluados.

Se triplica el mínimo de cuatro pruebas E2E exigido por la actividad.

### Recuperación ante errores

Los escenarios de recuperación utilizan mecanismos controlados de MSW para simular errores en los servicios REST y GraphQL.

Las pruebas verifican la presentación de mensajes de error, la disponibilidad de la opción de reintento y la recuperación de los datos después de restablecer el servicio simulado.

Los mecanismos exclusivos de prueba permanecen aislados del código compilado para producción.

## Auditoría de seguridad

Se verifican las dependencias instaladas mediante las herramientas de auditoría de npm.

### Auditoría general

```bash
npm audit
```

**Resultado: 0 vulnerabilidades detectadas.**

### Auditoría de producción

```bash
npm audit --omit=dev
```

**Resultado: 0 vulnerabilidades detectadas.**

El proyecto conserva el archivo `package-lock.json` para reproducir las versiones instaladas.

Se utilizan las siguientes resoluciones de dependencias transitivas mediante `overrides`:

| Dependencia | Versión |
| --- | --- |
| glob | 15.0.3 |
| minimatch | 11.0.12 |

La compatibilidad de estas resoluciones fue verificada mediante las pruebas automatizadas, ESLint, compilación de producción e integración continua.

Los resultados de auditoría corresponden a la fecha de ejecución y a las versiones instaladas.

## Compilación de producción

```bash
npm run build
```

La compilación utiliza Vite 8.4.2 y la división del código mediante Rolldown, separando las principales dependencias en archivos independientes.

### Resultados

| Recurso | Tamaño | Tamaño gzip |
| --- | ---: | ---: |
| HTML | 1,17 kB | 0,43 kB |
| CSS | 4,58 kB | 1,61 kB |
| Runtime | 0,77 kB | 0,44 kB |
| Aplicación | 19,93 kB | 6,07 kB |
| React Router | 37,64 kB | 13,48 kB |
| React | 218,21 kB | 68,13 kB |
| Apollo | 330,83 kB | 91,48 kB |
| MSW | 447,63 kB | 167,21 kB |

Resultado de la validación final:

- 702 módulos transformados.
- Compilación completada en 604 ms.
- Sin errores de compilación.
- Sin advertencias por tamaño de archivos JavaScript.
- Archivos de producción generados correctamente en `dist/`.

## Integración continua — GitHub Actions

Se incorpora un flujo de integración continua para ejecutar automáticamente las validaciones de calidad del proyecto.

La configuración se encuentra en:

```text
.github/workflows/calidad.yml
```

El workflow se denomina **Calidad de código - MundoFitness** y se ejecuta mediante:

- Cambios publicados en la rama `main`.
- Pull requests dirigidos a la rama `main`.
- Ejecución manual mediante `workflow_dispatch`.

El entorno de ejecución utiliza Ubuntu y Node.js 24.21.0.

### Validaciones automatizadas

| Etapa | Validación |
| --- | --- |
| Preparación | Descarga del repositorio y configuración de Node.js. |
| Dependencias | Instalación reproducible mediante `npm ci`. |
| Calidad | ESLint sin errores ni advertencias. |
| Seguridad | Auditoría general y de producción. |
| Pruebas | Ejecución de Jest y verificación de cobertura. |
| Navegador | Verificación de Google Chrome. |
| Cypress | Verificación de instalación y ejecución de pruebas E2E. |
| Producción | Compilación mediante Vite. |
| Aislamiento | Verificación de ausencia de mecanismos exclusivos de prueba en producción. |
| Evidencias | Almacenamiento del informe de cobertura. |

El workflow también contempla el almacenamiento de capturas de Cypress cuando se producen fallos.

### Resultado de integración continua

La ejecución, finalizó correctamente.

- Estado: **Success**.
- Trabajo: Validación integral del frontend.
- Duración: 1 minuto y 1 segundo.
- Sin advertencias visibles en la ejecución final.
- Informe de cobertura almacenado como artefacto.
- Retención de artefactos: 30 días.

**Ejecución de GitHub Actions:**

https://github.com/FranciscoHenriquezAlvarez/Bimestre_09_DFII_Exp3_S8_FranciscoHenriquez/actions/runs/49187347088

La integración continua permite detectar regresiones y verificar la calidad del código antes de realizar nuevas publicaciones.

La publicación en GitHub Pages se realiza mediante el comando `npm run deploy`.

## Validación técnica final

| Validación | Resultado |
| --- | --- |
| Suites Jest | 3/3 aprobadas |
| Pruebas Jest y RTL | 30/30 aprobadas |
| Statements | 100 % |
| Branches | 100 % |
| Functions | 100 % |
| Lines | 100 % |
| Archivos de pruebas Cypress | 2/2 aprobados |
| Pruebas Cypress E2E | 12/12 aprobadas |
| **Total de pruebas automatizadas** | **42/42 aprobadas** |
| ESLint | 0 errores y 0 advertencias |
| Auditoría general | 0 vulnerabilidades |
| Auditoría de producción | 0 vulnerabilidades |
| Compilación de producción | Exitosa |
| GitHub Actions | Exitosa |
| GitHub Pages | Publicado y verificado |

## Pruebas de compatibilidad entre navegadores

Se realizaron pruebas manuales utilizando Microsoft Edge y Google Chrome para verificar la presentación de contenidos, navegación, consultas simuladas, planificación de sesiones y seguimiento del progreso.

### Metodología

Se compararon las vistas de la aplicación ejecutada localmente mediante Vite, utilizando ambos navegadores abiertos simultáneamente.

En las capturas comparativas, Microsoft Edge se encuentra a la izquierda y Google Chrome a la derecha.

Se utilizaron sesiones de entrenamiento almacenadas independientemente en cada navegador, verificando la consistencia de los indicadores de progreso.

### Resultados de compatibilidad

| Verificación | Microsoft Edge | Google Chrome | Evidencia |
| --- | --- | --- | --- |
| Página de inicio | Correcta | Correcta | 08 |
| Catálogo REST | Correcta | Correcta | 09 |
| Detalle GraphQL | Correcta | Correcta | 10 |
| Plan de entrenamiento | Correcta | Correcta | 11 |
| Indicadores de progreso | Correcta | Correcta | 12 |
| Modo oscuro | Correcta | Correcta | 13 |
| Activación de MSW | Confirmada | Confirmada | 14–15 |
| Página 404 | Correcta | Correcta | 16 |

Las diferencias de distribución observadas en las ventanas corresponden al espacio disponible para la interfaz y a su comportamiento adaptable.

Los datos presentados por los servicios simulados y los indicadores de progreso son consistentes en los escenarios evaluados.

## Pruebas de diseño responsivo

### Dimensiones evaluadas

| Formato | Dimensiones de la vista | Método |
| --- | --- | --- |
| Escritorio | Ventanas de navegador en paralelo | Visualización directa |
| Tablet | 768 × 1024 px | Emulación mediante Chrome DevTools |
| Móvil | 390 × 844 px | Emulación mediante Microsoft Edge DevTools |

Las pruebas de tablet y móvil se realizaron en orientación vertical mediante emulación de pantalla, no en dispositivos físicos.

### Resultados de responsividad

| Vista evaluada | Resultado | Observación |
| --- | --- | --- |
| Inicio en escritorio | Correcto | Distribución adaptable del contenido principal. |
| Catálogo en escritorio | Correcto | Tarjetas organizadas según el ancho disponible. |
| Detalle en escritorio | Correcto | Reorganización de ejercicios y formulario de planificación. |
| Mi progreso en tablet | Correcto | Indicadores distribuidos en dos columnas. |
| Mi progreso en móvil | Correcto | Indicadores reorganizados en una columna. |
| Encabezado en móvil | Correcto | Navegación y selector de tema adaptados al ancho disponible. |

En las áreas visibles de las capturas no se observan desbordamientos horizontales. El contenido que excede la altura de la pantalla se presenta mediante desplazamiento vertical.

## Evidencias de ejecución

Los registros técnicos se encuentran en la carpeta `evidencias/`, ubicada en la raíz del proyecto.

| Archivo | Contenido |
| --- | --- |
| [01-eslint.txt](evidencias/01-eslint.txt) | Validación ESLint. |
| [02-jest.txt](evidencias/02-jest.txt) | Ejecución de las 30 pruebas Jest. |
| [03-cobertura.txt](evidencias/03-cobertura.txt) | Resultados de cobertura. |
| [04-cypress.txt](evidencias/04-cypress.txt) | Ejecución de las 12 pruebas E2E. |
| [05-auditoria.txt](evidencias/05-auditoria.txt) | Auditoría general de dependencias. |
| [06-auditoria-produccion.txt](evidencias/06-auditoria-produccion.txt) | Auditoría de dependencias de producción. |
| [07-build.txt](evidencias/07-build.txt) | Compilación de producción. |

## Evidencias visuales

Las capturas 08–16 documentan las pruebas funcionales, de compatibilidad y responsividad.

Las capturas 17–24 documentan las pruebas automatizadas, cobertura, calidad del código, seguridad, compilación e integración continua.

### 08. Página de inicio en escritorio

Se observa la presentación de MundoFitness, el encabezado, la navegación, el botón de exploración y las secciones informativas en Microsoft Edge y Google Chrome.

![Página de inicio en Microsoft Edge y Google Chrome](evidencias/08_Inicio_Edge_Chrome.png)

### 09. Catálogo de entrenamientos REST

Se observa el catálogo de 12 entrenamientos, los campos de búsqueda y filtrado, las categorías, niveles, duraciones y botones de acceso al detalle.

![Catálogo REST de entrenamientos](evidencias/09_Catalogo_REST.png)

### 10. Detalle de entrenamiento GraphQL

Se presenta el entrenamiento Cardio para principiantes, incluyendo duración, categoría, calorías estimadas, ejercicios, series, repeticiones y formulario de planificación.

![Detalle de entrenamiento GraphQL](evidencias/10_Detalle_GraphQL.png)

### 11. Plan de entrenamiento

Se observan dos sesiones registradas en cada navegador, una completada y otra pendiente, junto con las opciones para cambiar su estado o eliminarlas.

![Plan de entrenamiento](evidencias/11_Mi_Plan.png)

### 12. Seguimiento del progreso

Se verifica el cálculo de los indicadores para dos sesiones planificadas y una completada:

- 25 minutos realizados.
- 125 kcal estimadas.
- 50 % de avance.

![Indicadores de progreso](evidencias/12_Mi_Progreso.png)

### 13. Modo oscuro

Se observa la aplicación del tema oscuro en la sección Mi progreso, conservando los indicadores y la distribución de los contenidos.

![Modo oscuro en Microsoft Edge y Google Chrome](evidencias/13_Modo_Oscuro.png)

### 14. Responsividad en tablet (768 × 1024 px)

Se observa la sección Mi progreso adaptada a una pantalla de tablet, con los indicadores distribuidos en dos columnas y la barra de avance visible.

La consola de desarrollo muestra la activación de MSW.

![Responsividad en tablet](evidencias/14_Responsividad_Tablet.png)

### 15. Responsividad en móvil (390 × 844 px)

Se observa el encabezado reorganizado, el selector de tema y los indicadores de progreso distribuidos en una columna.

La consola de Microsoft Edge muestra la activación de MSW.

![Responsividad en móvil](evidencias/15_Responsividad_Movil.png)

### 16. Página 404

Se verifica el manejo de una ruta inexistente, mostrando el mensaje de página no encontrada y el enlace para regresar al inicio.

![Página 404 en Microsoft Edge y Google Chrome](evidencias/16_Pagina_404.png)

### 17. Ejecución de pruebas Jest

Las tres suites y las 30 pruebas finalizaron correctamente, sin fallos.

![Pruebas Jest aprobadas](evidencias/17_Pruebas_Jest.png)

### 18. Cobertura Jest en terminal

La cobertura global alcanza 100 % en Statements, Branches, Functions y Lines dentro del alcance de medición configurado.

![Cobertura Jest en terminal](evidencias/18_Cobertura_Jest.png)

### 19. Informe HTML de cobertura

El informe generado por Jest presenta los resultados globales y el desglose por directorio, con 100 % en los cuatro indicadores.

![Informe HTML de cobertura](evidencias/19_Informe_Cobertura_HTML.png)

### 20. Cypress E2E

Se observa el resumen de ejecución de los dos archivos de pruebas Cypress, con 12 escenarios aprobados y ningún fallo.

![Cypress E2E: 12 pruebas aprobadas](evidencias/20_Cypress_E2E.png)

### 21. Validación ESLint

La ejecución de ESLint con un máximo permitido de cero advertencias finalizó correctamente.

![Validación ESLint](evidencias/21_ESLint.png)

### 22. Auditoría de seguridad

La auditoría general y la auditoría de producción registraron cero vulnerabilidades.

![Auditoría de seguridad](evidencias/22_Auditoria.png)

### 23. Compilación de producción

La compilación mediante Vite 8.4.2 finalizó correctamente, con 702 módulos transformados y sin advertencias de tamaño de archivos.

![Compilación de producción](evidencias/23_Build.png)

### 24. Integración continua mediante GitHub Actions

Se observa la ejecución satisfactoria del workflow de calidad, incluyendo instalación de dependencias, ESLint, auditorías, Jest, Cypress, compilación y almacenamiento del informe de cobertura.

![Integración continua mediante GitHub Actions](evidencias/24_GitHub_Actions.png)

## Revisión de cumplimiento — Semana 08

La actividad exige desarrollar una aplicación frontend para el seguimiento de entrenamientos, utilizando HTML, JavaScript, CSS y React, integrar servicios REST y GraphQL simulados, implementar pruebas mediante Jest y React Testing Library, alcanzar una cobertura mínima del 70 % y crear al menos cuatro pruebas Cypress E2E.

Los resultados registrados satisfacen los requisitos técnicos de la actividad.

| Criterio de la pauta | Respaldo | Nivel estimado | Puntaje estimado |
| --- | --- | --- | ---: |
| Construcción y funcionamiento del frontend | Aplicación funcional con catálogo REST, detalle GraphQL, planificación, seguimiento y diseño adaptable. | CL | 20/20 |
| Implementación y utilización de Jest | Configuración funcional, tres suites y 30 pruebas aprobadas. | CL | 10/10 |
| Implementación y utilización de React Testing Library | Verificación de componentes, interacciones y flujos de datos. | CL | 10/10 |
| Creación de pruebas unitarias para lograr cobertura del código | 100 % en Statements, Branches, Functions y Lines dentro del alcance configurado. | CL | 25/25 |
| Implementación y utilización de Cypress | Configuración funcional, ejecución en Chrome y validación mediante GitHub Actions. | CL | 10/10 |
| Creación de pruebas E2E | 12 escenarios aprobados, incluyendo recuperación ante errores REST y GraphQL. | CL | 25/25 |
| **Total estimado** | **Completamente Logrado** | **CL** | **100/100** |

Esta autoevaluación se fundamenta en los resultados técnicos y las evidencias documentadas. No constituye una calificación oficial.

## Conclusiones de las pruebas

Las evidencias documentadas muestran resultados consistentes en Microsoft Edge y Google Chrome para las vistas y operaciones evaluadas.

Se verifica la presentación de datos REST y GraphQL simulados, la planificación de entrenamientos, la persistencia de las sesiones, el cálculo de indicadores de progreso y la visualización de los temas claro y oscuro.

Las pruebas de diseño responsivo respaldan la adaptación de la interfaz a las dimensiones evaluadas de escritorio, tablet y móvil.

Las pruebas automatizadas permiten verificar tanto los flujos exitosos como los escenarios de error y recuperación.

## Conclusión Semana 08

El desarrollo de MundoFitness integra los conocimientos adquiridos durante las experiencias de aprendizaje de la asignatura Desarrollo Frontend II, aplicando componentes React, navegación, servicios REST y GraphQL, administración de estado, persistencia, diseño responsivo y herramientas de calidad de código.

La aplicación registra 30 pruebas Jest y React Testing Library aprobadas y 12 pruebas Cypress E2E aprobadas, alcanzando un total de 42 pruebas automatizadas exitosas.

La cobertura del código alcanza 100 % en los cuatro indicadores medidos, superando los requisitos de la actividad y el objetivo establecido por la rúbrica.

Las validaciones de ESLint, auditoría de seguridad y compilación de producción finalizaron satisfactoriamente. La incorporación de GitHub Actions permite reproducir automáticamente estas validaciones y conservar los informes de cobertura.

La publicación en GitHub Pages y las verificaciones manuales de funcionamiento respaldan el cierre técnico de la actividad sumativa de Semana 08.
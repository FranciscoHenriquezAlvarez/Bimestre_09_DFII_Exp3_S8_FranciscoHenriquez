// Obtener elementos mediante selectores exclusivos para pruebas E2E.

const selector = nombre => `[data-cy="${nombre}"]`;

// Obtener los manejadores de MSW desde el entorno de pruebas.

const obtenerMocks = () =>
  cy.window()
    .its('mundoFitnessMocks')
    .should('exist');

describe('MundoFitness: recuperación ante errores de API', () => {
  beforeEach(() => {
    cy.visit('/');
    obtenerMocks();
  });

  afterEach(() => {
    obtenerMocks().then(({ worker }) => {
      worker.resetHandlers();
    });
  });

  it('Maneja un error REST y permite reintentar', () => {
    obtenerMocks().then(({ worker, http, HttpResponse }) => {
      worker.use(
        http.get('*/api/entrenamientos', () =>
          new HttpResponse(null, {
            status: 503,
          })
        )
      );
    });

    cy.get(selector('explorar')).click();

    cy.get('[role="alert"]')
      .should('be.visible')
      .and('contain.text', 'Error HTTP 503');

    cy.get(selector('entrenamiento-card'))
      .should('not.exist');

    obtenerMocks().then(({ worker }) => {
      worker.resetHandlers();
    });

    cy.get('[role="alert"]').within(() => {
      cy.contains('button', 'Reintentar').click();
    });

    cy.get('[role="alert"]').should('not.exist');

    cy.get(selector('entrenamiento-card'))
      .should('have.length', 12);

    cy.contains('12 entrenamientos disponibles')
      .should('be.visible');

    cy.get(selector('detalle-1'))
      .should('be.visible');
  });

  it('Maneja un error GraphQL y permite reintentar', () => {
    cy.get(selector('explorar')).click();

    cy.get(selector('entrenamiento-card'))
      .should('have.length', 12);

    obtenerMocks().then(({ worker, graphql, HttpResponse }) => {
      worker.use(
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
    });

    cy.get(selector('detalle-1')).click();

    cy.get('[role="alert"]')
      .should('be.visible')
      .and(
        'contain.text',
        'No fue posible cargar el detalle.'
      );

    cy.get(selector('agregar')).should('not.exist');

    obtenerMocks().then(({ worker }) => {
      worker.resetHandlers();
    });

    cy.get('[role="alert"]').within(() => {
      cy.contains('button', 'Reintentar').click();
    });

    cy.get('[role="alert"]').should('not.exist');

    cy.contains('h1', 'Cardio para principiantes')
      .should('be.visible');

    cy.contains('125 kcal estimadas')
      .should('be.visible');

    cy.contains('Marcha activa')
      .should('be.visible');

    cy.contains('Saltos suaves')
      .should('be.visible');

    cy.get(selector('fecha')).should('be.visible');
    cy.get(selector('agregar')).should('be.visible');
  });
});
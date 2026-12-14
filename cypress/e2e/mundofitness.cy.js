// Obtener elementos mediante selectores exclusivos para pruebas E2E.

const selector = nombre => `[data-cy="${nombre}"]`;

// Abrir el catálogo y verificar la carga de los entrenamientos.

const abrirCatalogo = () => {
  cy.visit('/');
  cy.get(selector('explorar')).click();
  cy.get(selector('entrenamiento-card')).should('have.length', 12);
};

// Registrar un entrenamiento mediante su detalle individual.

const registrarEntrenamiento = (id, fecha) => {
  cy.get(selector(`detalle-${id}`)).click();
  cy.get(selector('fecha')).type(fecha);
  cy.get(selector('agregar')).click();
  cy.contains('Entrenamiento agregado al plan.').should('be.visible');
};

// Registrar una sesión y acceder al plan de entrenamiento.

const agregarSesion = () => {
  abrirCatalogo();
  registrarEntrenamiento(1, '2026-12-20');
  cy.get(selector('nav-plan')).click();
  cy.get(selector('sesion')).should('have.length', 1);
};

// Comprobar los cinco indicadores de progreso.

const verificarProgreso = (
  planificadas,
  completadas,
  minutos,
  calorias,
  porcentaje
) => {
  cy.get(selector('planificadas'))
    .should('have.text', String(planificadas));

  cy.get(selector('completadas'))
    .should('have.text', String(completadas));

  cy.get(selector('minutos'))
    .should('have.text', String(minutos));

  cy.get(selector('calorias'))
    .should('have.text', String(calorias));

  cy.get(selector('porcentaje'))
    .should('have.text', `${porcentaje}%`);
};

describe('MundoFitness: flujos principales', () => {
  it('Explora el catálogo REST', () => {
    abrirCatalogo();

    cy.get(selector('entrenamiento-card'))
      .first()
      .should('contain.text', 'Cardio para principiantes')
      .and('contain.text', '25 min')
      .and('contain.text', 'Cardio');

    cy.get(selector('detalle-1')).should('be.visible');
  });

  it('Filtra por categoría', () => {
    abrirCatalogo();

    cy.get(selector('categoria')).select('Fuerza');

    cy.get(selector('entrenamiento-card'))
      .should('have.length', 2);

    cy.contains('Fuerza de tren superior').should('be.visible');
    cy.contains('Fuerza de tren inferior').should('be.visible');
    cy.contains('Cardio para principiantes').should('not.exist');

    cy.get(selector('categoria')).select('Todas');

    cy.get(selector('entrenamiento-card'))
      .should('have.length', 12);
  });

  it('Busca y muestra resultados vacíos', () => {
    abrirCatalogo();

    cy.get(selector('buscar')).type('resistencia');

    cy.get(selector('entrenamiento-card'))
      .should('have.length', 1)
      .and('contain.text', 'Cardio de resistencia');

    cy.get(selector('buscar')).clear().type('xyz');

    cy.get(selector('entrenamiento-card')).should('not.exist');

    cy.contains('No encontramos entrenamientos.')
      .should('be.visible');

    cy.get(selector('buscar')).clear();

    cy.get(selector('entrenamiento-card'))
      .should('have.length', 12);
  });

  it('Consulta el detalle GraphQL', () => {
    abrirCatalogo();

    cy.get(selector('detalle-1')).click();

    cy.contains('h1', 'Cardio para principiantes')
      .should('be.visible');

    cy.contains('25 min').should('be.visible');
    cy.contains('125 kcal estimadas').should('be.visible');

    cy.contains('Ejercicios y repeticiones')
      .should('be.visible');

    cy.contains('Marcha activa').should('be.visible');
    cy.contains('Saltos suaves').should('be.visible');

    cy.contains('li', 'Marcha activa')
      .should('contain.text', '3 series de 10');

    cy.contains('li', 'Saltos suaves')
      .should('contain.text', '3 series de 12');

    cy.get(selector('fecha')).should('be.visible');
    cy.get(selector('agregar')).should('be.visible');
  });

  it('Registra y conserva una sesión', () => {
    agregarSesion();

    cy.get(selector('sesion'))
      .should('contain.text', 'Cardio para principiantes')
      .and('contain.text', '2026-12-20')
      .and('contain.text', '25 min')
      .and('contain.text', 'Pendiente');

    cy.reload();

    cy.get(selector('sesion'))
      .should('have.length', 1)
      .and('contain.text', 'Cardio para principiantes')
      .and('contain.text', '2026-12-20')
      .and('contain.text', 'Pendiente');
  });

  it('Completa una sesión y consulta el progreso', () => {
    agregarSesion();

    cy.get(selector('completar')).click();

    cy.get(selector('sesion'))
      .should('contain.text', 'Completado');

    cy.get(selector('nav-progreso')).click();

    verificarProgreso(1, 1, 25, 125, 100);

    cy.reload();

    verificarProgreso(1, 1, 25, 125, 100);
  });

  it('Elimina una sesión del plan', () => {
    agregarSesion();

    cy.get(selector('eliminar')).click();

    cy.get(selector('sesion')).should('not.exist');

    cy.contains('Aún no tienes sesiones')
      .should('be.visible');

    cy.reload();

    cy.get(selector('sesion')).should('not.exist');

    cy.contains('Aún no tienes sesiones')
      .should('be.visible');

    cy.get(selector('nav-progreso')).click();

    verificarProgreso(0, 0, 0, 0, 0);
  });

  it('Conserva el tema oscuro y permite volver al claro', () => {
    cy.visit('/');

    cy.get(selector('tema'))
      .click()
      .should('have.attr', 'aria-pressed', 'true');

    cy.reload();

    cy.get(selector('tema'))
      .should('have.attr', 'aria-pressed', 'true')
      .click();

    cy.get(selector('tema'))
      .should('have.attr', 'aria-pressed', 'false');
  });

  it('Revierte una sesión completada a pendiente', () => {
    agregarSesion();

    cy.get(selector('completar')).click();

    cy.get(selector('sesion'))
      .should('contain.text', 'Completado');

    cy.get(selector('nav-progreso')).click();

    verificarProgreso(1, 1, 25, 125, 100);

    cy.get(selector('nav-plan')).click();

    cy.get(selector('completar'))
      .should('have.text', 'Marcar pendiente')
      .click();

    cy.get(selector('sesion'))
      .should('contain.text', 'Pendiente');

    cy.get(selector('nav-progreso')).click();

    verificarProgreso(1, 0, 0, 0, 0);
  });

  it('Calcula el progreso de múltiples sesiones', () => {
    abrirCatalogo();

    registrarEntrenamiento(1, '2026-12-20');

    cy.get(selector('nav-catalogo')).click();

    registrarEntrenamiento(3, '2026-12-21');

    cy.get(selector('nav-plan')).click();

    cy.get(selector('sesion')).should('have.length', 2);

    cy.get(selector('nav-progreso')).click();

    verificarProgreso(2, 0, 0, 0, 0);

    cy.get(selector('nav-plan')).click();

    cy.get(selector('sesion')).first().within(() => {
      cy.get(selector('completar')).click();
    });

    cy.get(selector('nav-progreso')).click();

    verificarProgreso(2, 1, 25, 125, 50);

    cy.get(selector('nav-plan')).click();

    cy.get(selector('sesion')).last().within(() => {
      cy.get(selector('completar')).click();
    });

    cy.get(selector('nav-progreso')).click();

    verificarProgreso(2, 2, 60, 300, 100);

    cy.reload();

    verificarProgreso(2, 2, 60, 300, 100);
  });
});
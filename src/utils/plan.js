export function leerPlan() {
  try {
    const datos = JSON.parse(localStorage.getItem('fitness-plan') || '[]');
    return Array.isArray(datos) ? datos : [];
  } catch {
    return [];
  }
}

export function calcularProgreso(plan) {
  const completos = plan.filter(item => item.completado);

  return {
    total: plan.length,
    completos: completos.length,
    minutos: completos.reduce(
      (total, item) => total + item.duracion,
      0
    ),
    calorias: completos.reduce(
      (total, item) => total + (item.calorias ?? 0),
      0
    ),
    porcentaje: plan.length
      ? Math.round(completos.length / plan.length * 100)
      : 0,
  };
}
import { useEffect, useState } from 'react';
import { PlanContext } from './plan';
import { leerPlan } from '../utils/plan';

export default function PlanProvider({ children }) {
  const [plan, setPlan] = useState(leerPlan);
  useEffect(() => { localStorage.setItem('fitness-plan', JSON.stringify(plan)); }, [plan]);
  const agregar = (item, fecha) => setPlan(actual => [...actual, { ...item, fecha, clave: crypto.randomUUID(), completado: false }]);
  const alternar = clave => setPlan(actual => actual.map(item => item.clave === clave ? { ...item, completado: !item.completado } : item));
  const eliminar = clave => setPlan(actual => actual.filter(item => item.clave !== clave));
  return <PlanContext.Provider value={{ plan, agregar, alternar, eliminar }}>{children}</PlanContext.Provider>;
}

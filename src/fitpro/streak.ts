// @ts-nocheck
// Racha: se mantiene si fallas hasta 2 días; con 3 días sin ejercicio se pierde.
export const MAX_MISSED = 2;
const dayN = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return Math.round(x.getTime() / 864e5); };
export function daysSince(lastDay, now = new Date()) { return lastDay ? dayN(now) - dayN(lastDay) : Infinity; }
// Racha nueva al entrenar hoy
export function nextStreak(lastDay, streak, now = new Date()) {
  const d = daysSince(lastDay, now);
  if (d === 0) return streak || 1;
  if (d <= MAX_MISSED + 1) return (streak || 0) + 1;
  return 1;
}
// Racha que se ve ahora (0 si ya pasaron 3 días sin entrenar)
export function liveStreak(lastDay, streak, now = new Date()) {
  return daysSince(lastDay, now) <= MAX_MISSED + 1 ? (streak || 0) : 0;
}
export function daysLeft(lastDay, now = new Date()) { return Math.max(0, MAX_MISSED + 1 - daysSince(lastDay, now)); }

// Calendario menstrual: fases del ciclo
export function cycleInfo(start, cycle = 28, period = 5, date = new Date()) {
  if (!start) return null;
  const d = ((dayN(date) - dayN(start)) % cycle + cycle) % cycle; const ov = cycle - 14;
  if (d < period) return { day: d + 1, phase: 'menstruacion', label: 'Menstruación', tip: 'Entreno suave: caminar, estiramientos y yoga. Escucha a tu cuerpo.' };
  if (d >= ov - 4 && d <= ov + 1) return { day: d + 1, phase: 'fertil', label: 'Días fértiles', tip: 'Tienes más energía: buen momento para fuerza y récords.' };
  if (d < ov - 4) return { day: d + 1, phase: 'folicular', label: 'Fase folicular', tip: 'Energía en subida: entrena fuerte y sube intensidad.' };
  return { day: d + 1, phase: 'lutea', label: 'Fase lútea', tip: 'Puede haber cansancio o hinchazón: cardio moderado y bebe agua.' };
}

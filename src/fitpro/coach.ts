// @ts-nocheck
// Dureza del coach: cambia descansos, tiempo de trabajo, misiones y frases.
export const COACH = {
  normal: { id: 'normal', name: 'Normal', rest: 1, work: 1, quest: 1, penalty: 30,
    desc: 'Descansos completos y voz tranquila.' },
  duro: { id: 'duro', name: 'Duro', rest: 0.7, work: 1.1, quest: 1.25, penalty: 60,
    desc: '30% menos descanso, 10% más trabajo y coach exigente.' },
  monarca: { id: 'monarca', name: 'Monarca', rest: 0.5, work: 1.2, quest: 1.5, penalty: 100,
    desc: 'La mitad de descanso, 20% más trabajo. Sin piedad.' },
};
export const coachOf = (settings) => COACH[settings?.coach] || COACH.duro;

// Aplica la dureza a una rutina (no modifica la original)
export function applyCoach(routine, settings) {
  const c = coachOf(settings);
  return { ...routine, exercises: routine.exercises.map((e) => ({ ...e,
    time: Math.round(e.time * c.work), rest: Math.max(5, Math.round(e.rest * c.rest)) })) };
}

const PUSH = {
  normal: ['Bien hecho, sigue así.', 'Buen ritmo.', 'Respira y continúa.', 'Vas muy bien.', 'Mantén la técnica.', 'Un poco más, tú puedes.', 'Controla la bajada.', 'Excelente postura.', 'Cada repetición cuenta.', 'Tranquilo, constante.', 'Ya casi.', 'Respira por la nariz.', 'Hoy eres mejor que ayer.', 'Sigue sumando experiencia.'],
  duro: ['¡Sin excusas! ¡Sigue!', '¡No te detengas ahora!', '¡Más fuerte! ¡Tú puedes más!', '¡El dolor es temporal, la fuerza se queda!', '¡Nadie va a hacerlo por ti!', '¡Aprieta! ¡Aprieta!', '¡Eso no es todo lo que tienes!', '¡La comodidad no sube de nivel!', '¡Más rápido, sin perder técnica!', '¡El cansancio miente, sigue!', '¡Cada gota de sudor es experiencia!', '¡No bajes el ritmo!', '¡Termina lo que empezaste!', '¡Los cazadores no se rinden!', '¡Demuestra quién manda aquí!', '¡Mente fuerte, cuerpo fuerte!'],
  monarca: ['¡Los débiles se rinden aquí! ¡Tú no!', '¡Levántate! ¡El Sistema te observa!', '¡Ni un segundo de descanso mental!', '¡Si paras, empiezas de cero!', '¡ARISE! ¡Levántate otra vez!', '¡El Monarca no conoce el límite!', '¡Rompe tu propio récord ahora!', '¡Tu sombra entrena más que tú!', '¡Duele? Perfecto, estás creciendo!', '¡La mazmorra no tiene piedad, tú tampoco!', '¡Eres el único que sube de nivel solo!', '¡Quema todo! ¡Ni un gramo de excusa!', '¡Tus enemigos entrenan mientras dudas!', '¡Más! ¡Más! ¡El Sistema exige más!', '¡Hoy no se negocia!', '¡Conviértete en leyenda o vete!'],
};
const REST = {
  normal: [(n) => `Descansa. Siguiente: ${n}.`, (n) => `Respira hondo. Ahora viene ${n}.`, (n) => `Toma agua si quieres. Sigue ${n}.`],
  duro: [(n) => `Descanso corto. No te enfríes. Viene ${n}.`, (n) => `Recupera rápido. ${n} no espera.`, (n) => `No te sientes. Prepárate para ${n}.`, (n) => `Sacude los brazos. ${n} ya viene.`],
  monarca: [(n) => `Respira rápido. ${n} te espera. Prepárate.`, (n) => `El descanso es para los débiles. ${n} en segundos.`, (n) => `Tu enemigo no descansa. ${n}, ya.`, (n) => `Cinco segundos más y vuelves al combate: ${n}.`],
};
export const START = {
  normal: ['Vamos a empezar. Con calma y buena técnica.', 'El portal está abierto. Empecemos.'],
  duro: ['El portal está abierto. Entra y no salgas sin victoria.', 'Hoy vienes a sufrir y a crecer. Empieza.'],
  monarca: ['El Sistema te ha elegido. Demuéstralo.', 'Mazmorra de rango S. Sobrevive.'],
};
export const pushLine = (settings, i = 0) => { const l = PUSH[coachOf(settings).id]; return l[Math.abs(i) % l.length]; };
let rc = 0;
export const restLine = (settings, next) => { const l = REST[coachOf(settings).id]; return l[rc++ % l.length](next); };
export const startLine = (settings) => { const l = START[coachOf(settings).id]; return l[Math.floor(Math.random() * l.length)]; };

// El coach sugiere subir dureza según tu progreso
export function suggestCoach(user) {
  const best = user.best || 0, n = (user.history || []).length;
  if (best >= 14 || n >= 40) return 'monarca';
  if (best >= 5 || n >= 10) return 'duro';
  return 'normal';
}

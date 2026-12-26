// Lo que dice Lumi. Consejos cortos, concretos y sin regaños.
const FOCUS = [
  'Haz solo el primer pasito. Lo demás llega solo.',
  'Guarda lo que te distrae en un cajón. ¡Vuelve en un rato!',
  'Pon todo lo que necesitas en la mesa antes de empezar.',
  '¿Mucho movimiento? Salta 10 veces y luego empezamos.',
  'Una cosa a la vez. La que sigue puede esperar.',
  'Di en voz alta lo que vas a hacer. ¡Ayuda muchísimo!',
  'Si te distraes, no pasa nada. Respira y regresa.',
  'Toma un traguito de agua antes de empezar.',
  'Pon el reloj de enfoque y yo te cuido el tiempo.',
  'Si algo es difícil, pide ayuda. ¡Eso también es valiente!',
];
const CHEER = ['¡Lo lograste!', '¡Eso brilló!', '¡Qué bien lo hiciste!', '¡Un pasito más!', '¡Tu esfuerzo cuenta!', '¡Choca esos cinco!'];
const DURING = ['Vas muy bien. Sigue en lo tuyo.', '¿Te distrajiste? Respira y vuelve, aquí estoy.', 'Mira cómo avanza el círculo. ¡Es gracias a ti!', 'Espalda derecha, pies en el piso. ¡Listo!', 'Solo esta cosa. Nada más.', 'Ya falta menos que antes.'];
const any = (l) => l[Math.floor(Math.random() * l.length)];
export const tip = () => any(FOCUS);
export const cheer = () => any(CHEER);
export const during = () => any(DURING);

/** Saludo según el momento del día y el avance. */
export function greet({ hour, done, total, all, streak, current, chests }) {
  if (!total) return { mood: 'piensa', text: 'Hoy no hay actividades. ¿Agregamos una con el botón +?' };
  if (all) return chests ? { mood: 'fiesta', text: '¡Terminaste todo! Tus cofres te están esperando.' } : { mood: 'fiesta', text: '¡Terminaste todo! Hoy brillaste muchísimo.' };
  if (hour >= 21) return { mood: 'sueño', text: 'Ya es tardecito. Mañana seguimos brillando.' };
  if (total - done === 1) return { mood: 'feliz', text: '¡Solo falta una! Ya casi abres tus cofres.' };
  if (current) return { mood: 'feliz', text: `Es momento de: ${current}. ¿Empezamos juntos?` };
  if (!done && streak > 1) return { mood: 'feliz', text: `¡Llevas ${streak} días seguidos! Vamos por otro.` };
  if (done) return { mood: 'feliz', text: `¡Ya llevas ${done}! ${tip()}` };
  return { mood: 'feliz', text: tip() };
}

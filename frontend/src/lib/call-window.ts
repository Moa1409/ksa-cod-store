/** Confirmation call window in Africa/Casablanca: 09:00–21:00 */

const CASA_TZ = "Africa/Casablanca";
const WINDOW_START = 9;
const WINDOW_END = 21;

function casaHour(now = new Date()): number {
  const hourStr = new Intl.DateTimeFormat("en-GB", {
    timeZone: CASA_TZ,
    hour: "numeric",
    hour12: false,
  }).format(now);
  return Number(hourStr);
}

export function isWithinCallWindow(now = new Date()): boolean {
  const hour = casaHour(now);
  return hour >= WINDOW_START && hour < WINDOW_END;
}

export type CallTiming = {
  inWindow: boolean;
  headline: string;
  detail: string;
};

export function getCallTiming(now = new Date()): CallTiming {
  if (isWithinCallWindow(now)) {
    return {
      inWindow: true,
      headline: "Nous vous appelons dans moins de 10 minutes",
      detail: "L'équipe de confirmation vous contacte maintenant pour valider l'adresse avant l'expédition.",
    };
  }
  return {
    inWindow: false,
    headline: "Votre commande est enregistrée — nous vous appelons demain matin",
    detail: "Les appels ont lieu de 9h à 21h (heure du Maroc).",
  };
}

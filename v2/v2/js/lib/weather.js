/* Petites fonctions de météo partagées par les cartes */

/* Code météo Open-Meteo → [texte, emoji] */
export function describe(c, day = 1) {
  if (c === 0) return ["Ciel dégagé", day ? "☀️" : "🌙"];
  if (c === 1) return ["Peu nuageux", day ? "🌤️" : "🌙"];
  if (c === 2) return ["Nuageux", "⛅"];
  if (c === 3) return ["Couvert", "☁️"];
  if (c === 45 || c === 48) return ["Brouillard", "🌫️"];
  if (c >= 51 && c <= 57) return ["Bruine", "🌦️"];
  if (c >= 61 && c <= 67) return ["Pluie", "🌧️"];
  if ((c >= 71 && c <= 77) || c === 85 || c === 86) return ["Neige", "❄️"];
  if (c >= 80 && c <= 82) return ["Averses", "🌦️"];
  if (c === 95) return ["Orage", "⛈️"];
  if (c >= 96) return ["Orage avec grêle", "⛈️"];
  return ["--", "·"];
}

/* Choix du ciel de fond */
export function skyFor(c, day = 1) {
  if (c >= 95) return "storm";
  if ((c >= 51 && c <= 67) || (c >= 71 && c <= 86)) return "rain";
  if (c === 2 || c === 3 || c === 45 || c === 48) return "cloudy";
  return day ? "clear-day" : "clear-night";
}

export const compass = deg => ["N", "NE", "E", "SE", "S", "SO", "O", "NO"][Math.round(deg / 45) % 8];

/* Point de rosée (formule de Magnus) */
export function dewPoint(t, h) {
  const a = 17.62, b = 243.12, g = Math.log(h / 100) + a * t / (b + t);
  return b * g / (a - g);
}

export const capeLabel = j => j > 2000 ? "Extrême" : j > 1000 ? "Fort" : j > 500 ? "Modéré" : j > 200 ? "Faible" : "Nul";

/* Variation de pression sur la dernière heure, en hPa/h (négatif = baisse) */
export function pressureRate(data) {
  const last = data[data.length - 1];
  if (!last || isNaN(last.pressure)) return null;
  const pts = data.filter(d => !isNaN(d.pressure) && last.ts - d.ts <= 3600000);
  if (pts.length < 3) return null;
  const dtH = (last.ts - pts[0].ts) / 3600000;
  return dtH < 0.2 ? null : (last.pressure - pts[0].pressure) / dtH;
}

/* Nombre à la française : 12,4 */
export const n = (v, d = 0) => (v === null || v === undefined || isNaN(v)) ? "--" : Number(v).toFixed(d).replace(".", ",");

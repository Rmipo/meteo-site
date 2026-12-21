/* Outils partagés par toutes les cartes */

/* Convertit le timestamp envoyé par Apps Script en millisecondes */
export function parseTS(raw) {
  if (raw === null || raw === undefined || raw === "") return NaN;
  if (typeof raw === "number") return raw;
  const s = String(raw).trim();
  if (/^\d{4}-\d{2}-\d{2}T/.test(s)) return Date.parse(s);
  const m = s.replace(/\//g, "-").match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2}):(\d{2})/);
  if (m) return new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]).getTime();
  return Date.parse(s);
}

/* « lundi 21 décembre 2026 à 14:03:00 » */
export function frDateTime(ts) {
  const d = new Date(ts);
  return d.toLocaleDateString("fr-FR", { weekday: "long", day: "2-digit", month: "long", year: "numeric" }) +
    " à " + d.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

/* 135 → « 2 h 15 min » ; 12 → « 12 min » */
export function ageText(min) {
  const m = Math.round(min);
  return m >= 60 ? Math.floor(m / 60) + " h " + String(m % 60).padStart(2, "0") + " min" : m + " min";
}

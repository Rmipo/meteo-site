/* Carte « Station live » : température, humidité, pression, tendance, statut */
import { CONFIG } from "../config.js";
import { frDateTime, ageText } from "../lib/utils.js";

let root = null;
const q = k => root.querySelector('[data-k="' + k + '"]');

/* Variation de pression sur la dernière heure, en hPa/h (négatif = baisse) */
function pressureRate(data) {
  const last = data[data.length - 1];
  if (isNaN(last.pressure)) return null;
  const pts = data.filter(d => !isNaN(d.pressure) && last.ts - d.ts <= 60 * 60000);
  if (pts.length < 3) return null;
  const dtH = (last.ts - pts[0].ts) / 3600000;
  return dtH < 0.2 ? null : (last.pressure - pts[0].pressure) / dtH;
}

export default {
  id: "live-station",
  tab: "live",

  mount(el) {
    root = el;
    el.innerHTML = `
      <div class="mesures-grid">
        <div class="mesure-col"><div class="mesure-label">🌡 Temp.</div><div class="mesure-val" data-k="temp">---</div><div class="mesure-unit">°C</div></div>
        <div class="mesure-col"><div class="mesure-label">💧 Humid.</div><div class="mesure-val" data-k="hum">---</div><div class="mesure-unit">%</div></div>
        <div class="mesure-col"><div class="mesure-label">⏲ Press.</div><div class="mesure-val" data-k="pres">---</div><div class="mesure-unit">hPa</div></div>
      </div>
      <div class="badge" data-k="trend">Tendance pression : --</div>
      <div class="status" data-k="status">Chargement…</div>`;
  },

  update({ data, error }) {
    const status = q("status");
    if (error || !data.length) {
      status.className = "status offline";
      status.textContent = error ? "Erreur de chargement — " + error.message : "Aucune donnée reçue";
      return;
    }
    const last = data[data.length - 1];
    q("temp").textContent = last.temperature.toFixed(1);
    q("hum").textContent  = isNaN(last.humidity) ? "---" : last.humidity.toFixed(0);
    q("pres").textContent = isNaN(last.pressure) ? "---" : last.pressure.toFixed(1);

    const rate = pressureRate(data);
    const badge = q("trend");
    if (rate === null) {
      badge.className = "badge";
      badge.textContent = "Tendance pression : données insuffisantes";
    } else {
      let label = "stable", cls = "badge", arrow = "➡️";
      if      (rate <= -3)   { label = "chute rapide";   cls += " danger"; arrow = "⬇️"; }
      else if (rate <= -1.5) { label = "baisse modérée"; cls += " warn";   arrow = "↘️"; }
      else if (rate >= 1.5)  { label = "hausse";                           arrow = "↗️"; }
      badge.className = cls;
      badge.textContent = arrow + " Pression " + label + " (" + (rate > 0 ? "+" : "") + rate.toFixed(1) + " hPa/h)";
    }

    const ageMin = (Date.now() - last.ts) / 60000;
    const offline = ageMin > CONFIG.OFFLINE_AFTER_MIN;
    status.className = "status" + (offline ? " offline" : "");
    status.innerHTML = '<span class="dot-live"></span>' + (offline
      ? "Station hors ligne — dernière mesure il y a " + ageText(ageMin)
      : "Dernière mesure : " + frDateTime(last.ts));
  }
};

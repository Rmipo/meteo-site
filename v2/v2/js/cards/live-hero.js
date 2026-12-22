/* En-tête : température de la station, conditions, ciel de fond, statut */
import { CONFIG } from "../config.js";
import { frDateTime, ageText } from "../lib/utils.js";
import { describe, skyFor, n } from "../lib/weather.js";

let root;
const q = k => root.querySelector('[data-k="' + k + '"]');

export default {
  id: "live-hero", tab: "live", bare: true,

  mount(el) {
    root = el;
    el.innerHTML = '<div class="hero"><div class="hero-place">Centre-Val de Loire</div>' +
      '<div class="hero-temp" data-k="t">--°</div><div class="hero-cond" data-k="c">Chargement…</div>' +
      '<div class="hero-hl" data-k="hl"></div><div class="hero-status" data-k="s"></div></div>';
  },

  update({ data, forecast: f, error }) {
    const last = data[data.length - 1];
    const temp = last ? last.temperature : (f ? f.now.temperature_2m : NaN);
    q("t").textContent = isNaN(temp) ? "--°" : Math.round(temp) + "°";

    if (f) {
      q("c").textContent = describe(f.now.weather_code, f.now.is_day)[0];
      document.body.dataset.sky = skyFor(f.now.weather_code, f.now.is_day);
    }

    /* Min / max du jour : mesurés par la station, sinon prévus */
    const t0 = new Date().setHours(0, 0, 0, 0);
    const today = data.filter(d => d.ts >= t0).map(d => d.temperature);
    const max = today.length ? Math.max(...today) : (f ? f.day.max : NaN);
    const min = today.length ? Math.min(...today) : (f ? f.day.min : NaN);
    q("hl").textContent = isNaN(max) ? "" : "Max. " + n(max) + "°  ·  Min. " + n(min) + "°";

    const s = q("s");
    if (!last) {
      s.className = "hero-status offline";
      s.textContent = (error ? "Station injoignable — " + error.message : "Aucune mesure reçue") + ". Conditions du modèle météo affichées.";
      return;
    }
    const ageMin = (Date.now() - last.ts) / 60000;
    const offline = ageMin > CONFIG.OFFLINE_AFTER_MIN;
    s.className = "hero-status" + (offline ? " offline" : "");
    s.innerHTML = '<span class="dot-live"></span>' + (offline
      ? "Station hors ligne — dernière mesure il y a " + ageText(ageMin)
      : "Mesuré par la station · " + frDateTime(last.ts));
  }
};

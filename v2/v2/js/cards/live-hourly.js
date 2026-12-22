/* Prévisions des 24 prochaines heures */
import { describe, n } from "../lib/weather.js";

let root;

export default {
  id: "live-hourly", tab: "live",

  mount(el) {
    root = el;
    el.innerHTML = '<div class="card-title">Prochaines heures</div><div class="hours" data-k="h"><span class="empty">Chargement…</span></div>';
  },

  update({ forecast: f }) {
    if (!f) return;
    root.querySelector('[data-k="h"]').innerHTML = f.hours.map((x, i) =>
      '<div class="hour"><small>' + (i === 0 ? "Maint." : x.time.slice(11, 13) + " h") + "</small>" +
      "<span>" + describe(x.code, x.day)[1] + "</span><span>" + n(x.temp) + "°</span>" +
      "<small>" + (x.rain > 0 ? n(x.rain, 1) + " mm" : "&nbsp;") + "</small></div>"
    ).join("");
  }
};

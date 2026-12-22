/* Tuiles : station (humidité, pression, foudre) + modèle (vent, pluie, CAPE…) */
import { ageText } from "../lib/utils.js";
import { compass, dewPoint, capeLabel, pressureRate, n } from "../lib/weather.js";

let root;

export default {
  id: "live-tiles", tab: "live", bare: true,

  mount(el) { root = el; },

  update({ data, forecast: f }) {
    const last = data[data.length - 1] || {};
    const now = f ? f.now : {};
    const day = f ? f.day : {};
    const strike = data.filter(d => d.lightningDist > 0).pop();
    const rate = pressureRate(data);
    const trend = rate === null ? "Tendance indisponible"
      : (rate <= -3 ? "⚠️ Chute rapide" : rate <= -1.5 ? "Baisse modérée" : rate >= 1.5 ? "En hausse" : "Stable") +
        " (" + (rate > 0 ? "+" : "") + n(rate, 1) + " hPa/h)";

    const tiles = [
      ["🌡️", "Ressenti", n(now.apparent_temperature) + "°", "Température réelle " + n(last.temperature, 1) + "°"],
      ["💧", "Humidité", n(last.humidity) + " %", "Point de rosée " + (last.temperature === undefined ? "--" : n(dewPoint(last.temperature, last.humidity))) + "°"],
      ["⏲️", "Pression", n(last.pressure, 1) + "<small> hPa</small>", trend],
      ["💨", "Vent", n(now.wind_speed_10m) + "<small> km/h</small>", (now.wind_direction_10m === undefined ? "--" : compass(now.wind_direction_10m)) + " · rafales " + n(now.wind_gusts_10m) + " km/h"],
      ["🌧️", "Précipitations", n(now.precipitation, 1) + "<small> mm</small>", "Prochaines 24 h : " + n(f && f.rain24, 1) + " mm"],
      ["☁️", "Nuages", n(now.cloud_cover) + " %", "Couverture du ciel"],
      ["⚡", "Instabilité (CAPE)", n(f && f.cape) + "<small> J/kg</small>", f ? capeLabel(f.cape) : "--"],
      ["🌩️", "Foudre locale", strike ? n(strike.lightningDist) + "<small> km</small>" : "Aucune",
        strike ? "il y a " + ageText((Date.now() - strike.ts) / 60000) : "Capteur : " + (last.lightningCount || 0) + " éclair(s) au total"],
      ["🌅", "Coucher du soleil", day.sunset ? day.sunset.slice(11, 16) : "--", "Lever : " + (day.sunrise ? day.sunrise.slice(11, 16) : "--")],
      ["☀️", "Indice UV max", n(day.uv), "Maximum prévu aujourd’hui"]
    ];

    root.innerHTML = '<div class="tiles">' + tiles.map(t =>
      '<div class="tile"><div class="tile-title">' + t[0] + " " + t[1] + '</div><div class="tile-val">' + t[2] + '</div><div class="tile-sub">' + t[3] + "</div></div>"
    ).join("") + "</div>";
  }
};

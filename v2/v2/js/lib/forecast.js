/* Prévisions et conditions du modèle (Open-Meteo) — mises en cache 10 minutes */
import { CONFIG } from "../config.js";

let cache = { t: 0, v: null };

export async function fetchForecast() {
  if (cache.v && Date.now() - cache.t < 600000) return cache.v;
  const url = "https://api.open-meteo.com/v1/forecast?latitude=" + CONFIG.LAT + "&longitude=" + CONFIG.LON +
    "&current=temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,weather_code,cloud_cover,wind_speed_10m,wind_direction_10m,wind_gusts_10m,pressure_msl,is_day" +
    "&hourly=temperature_2m,precipitation,weather_code,cape,is_day" +
    "&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max" +
    "&forecast_days=2&timezone=Europe%2FParis";
  const res = await fetch(url);
  if (!res.ok) throw new Error("Open-Meteo HTTP " + res.status);
  const j = await res.json();
  const h = j.hourly;
  const i0 = Math.max(0, h.time.findIndex(t => t.slice(0, 13) === j.current.time.slice(0, 13)));
  const hours = h.time.slice(i0, i0 + 24).map((t, k) => ({
    time: t, temp: h.temperature_2m[i0 + k], rain: h.precipitation[i0 + k], code: h.weather_code[i0 + k], day: h.is_day[i0 + k]
  }));
  cache = { t: Date.now(), v: {
    now: j.current, cape: h.cape[i0], hours,
    rain24: hours.reduce((s, x) => s + (x.rain || 0), 0),
    day: { max: j.daily.temperature_2m_max[0], min: j.daily.temperature_2m_min[0], sunrise: j.daily.sunrise[0], sunset: j.daily.sunset[0], uv: j.daily.uv_index_max[0] }
  } };
  return cache.v;
}

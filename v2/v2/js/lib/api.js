/* Lecture des mesures de la station (Google Sheets via Apps Script) */
import { CONFIG } from "../config.js";
import { parseTS } from "./utils.js";

export async function fetchMesures() {
  const res = await fetch(CONFIG.SHEETS_URL);
  if (!res.ok) throw new Error("HTTP " + res.status);
  const raw = await res.json();
  return (Array.isArray(raw) ? raw : [raw])
    .map(r => ({
      ts:              parseTS(r.timestamp),
      temperature:     parseFloat(r.temperature),
      humidity:        parseFloat(r.humidity),
      pressure:        parseFloat(r.pressure),
      lightningDist:   parseFloat(r.lightning_dist),
      lightningCount:  parseInt(r.lightning_count) || 0,
      lightningEnergy: parseFloat(r.lightning_energy) || 0
    }))
    .filter(r => !isNaN(r.ts) && !isNaN(r.temperature));
}

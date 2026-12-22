/* ============================================================
   MAIN — construit le site à partir de js/cards/index.js
   Tu n’as jamais besoin de modifier ce fichier pour ajouter une carte.
   ============================================================ */
import { CONFIG } from "./config.js";
import { fetchMesures } from "./lib/api.js";
import { fetchForecast } from "./lib/forecast.js";
import { TABS, CARDS } from "./cards/index.js";

const tabsEl  = document.getElementById("tabs");
const viewsEl = document.getElementById("views");

/* 1. Un bouton et une vue par onglet */
TABS.forEach(t => {
  const btn = document.createElement("button");
  btn.className = "tab";
  btn.textContent = t.label;
  btn.dataset.tab = t.id;
  btn.addEventListener("click", () => { location.hash = t.id; });
  tabsEl.appendChild(btn);

  const view = document.createElement("section");
  view.className = "view";
  view.id = "view-" + t.id;
  view.innerHTML = '<div class="grid"></div>';
  viewsEl.appendChild(view);
});

/* 2. Une carte dans la vue de son onglet */
CARDS.forEach(card => {
  const grid = document.querySelector("#view-" + card.tab + " .grid");
  if (!grid) { console.warn("Onglet inconnu pour la carte", card.id); return; }
  const el = document.createElement("article");
  el.className = "card" + (card.bare ? " bare" : "");
  el.id = "card-" + card.id;
  grid.appendChild(el);
  card.mount(el);
});

/* 3. Navigation : l’onglet actif suit l’adresse (#live, #orage…) */
function showTab() {
  const wanted = location.hash.slice(1);
  const id = TABS.some(t => t.id === wanted) ? wanted : TABS[0].id;
  document.querySelectorAll(".tab").forEach(b => b.classList.toggle("active", b.dataset.tab === id));
  document.querySelectorAll(".view").forEach(v => v.classList.toggle("active", v.id === "view-" + id));
}
window.addEventListener("hashchange", showTab);
showTab();

/* 4. Données : station + modèle, puis on prévient toutes les cartes */
async function refresh() {
  const [m, f] = await Promise.allSettled([fetchMesures(), fetchForecast()]);
  const ctx = {
    data:     m.status === "fulfilled" ? m.value : [],
    error:    m.status === "rejected"  ? m.reason : null,
    forecast: f.status === "fulfilled" ? f.value : null
  };
  CARDS.forEach(c => {
    try { c.update(ctx); } catch (e) { console.error("[" + c.id + "]", e); }
  });
}
refresh();
setInterval(refresh, CONFIG.REFRESH_MS);

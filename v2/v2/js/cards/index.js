/* ============================================================
   REGISTRE — la liste des onglets et des cartes du site
   Pour ajouter une carte plus tard :
     1. créer un fichier dans js/cards/
     2. l’importer ci-dessous
     3. l’ajouter dans la liste CARDS (l’ordre = l’ordre d’affichage)
   ============================================================ */
import liveHero from "./live-hero.js";
import liveHourly from "./live-hourly.js";
import liveTiles from "./live-tiles.js";
import { placeholder } from "./placeholder.js";

export const TABS = [
  { id: "live",       label: "Live" },
  { id: "orage",      label: "Orage" },
  { id: "radar",      label: "Radar" },
  { id: "historique", label: "Historique" }
];

export const CARDS = [
  liveHero,
  liveHourly,
  liveTiles,
  placeholder("orage-bientot", "orage", "Analyse orageuse", "À venir : indices d’instabilité, score d’orage et heure d’arrivée estimée."),
  placeholder("radar-bientot", "radar", "Radar", "À venir : radar Météo-France et trajectoire des cellules."),
  placeholder("histo-bientot", "historique", "Historique", "À venir : graphiques 24 h et 7 jours, tableau des mesures.")
];

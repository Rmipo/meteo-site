/* ============================================================
   CONFIG — le seul fichier où l’on change adresses et réglages
   ============================================================ */
export const CONFIG = {
  /* Adresse de ton Apps Script (celle qui finit par /exec) */
  SHEETS_URL: "https://script.google.com/macros/s/AKfycbzN4vd29mRmM9cnd4_hCjIbyqfooOkAfzYTB9tyKBZBBXfHR2zC_Pp3ngD_DTCF1wDs/exec",

  /* Position de la station */
  LAT: 46.42964,
  LON: 1.83906,

  /* Rafraîchissement automatique (en millisecondes) */
  REFRESH_MS: 60000,

  /* Au-delà de ce délai sans mesure, la station est déclarée hors ligne */
  OFFLINE_AFTER_MIN: 15
};

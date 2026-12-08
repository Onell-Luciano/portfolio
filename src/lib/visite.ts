/**
 * La visite guidée de l'accueil : les sections, dans l'ordre, deviennent des étapes.
 * Source unique pour l'en-tête, le billet de visite, le guide flottant et les titres de section.
 * Les libellés vivent dans les messages (`visite.etapes.<id>`), les durées ici.
 */
export const ETAPES = ["disciplines", "cas", "index", "methode", "inventaire", "parcours", "contact"] as const;
export type Etape = (typeof ETAPES)[number];

/** Temps de lecture estimé de chaque étape, en secondes. */
export const DUREES: Record<Etape, number> = {
  disciplines: 30,
  cas: 60,
  index: 60,
  methode: 30,
  inventaire: 30,
  parcours: 60,
  contact: 10,
};

export const DUREE_TOTALE_MIN = Math.round(Object.values(DUREES).reduce((a, b) => a + b, 0) / 60);

/** « 01 / 07 » : rang d'une étape dans la visite. */
export const rangEtape = (id: Etape) =>
  `${String(ETAPES.indexOf(id) + 1).padStart(2, "0")} / ${String(ETAPES.length).padStart(2, "0")}`;

/** Défilement doux vers une étape (instantané si l'utilisateur réduit les animations). */
export function allerAEtape(id: string, reduce?: boolean | null) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  history.replaceState(null, "", `#${id}`);
}

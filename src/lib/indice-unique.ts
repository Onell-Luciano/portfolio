/**
 * Indices d'interaction joués une seule fois par navigateur
 * (l'anneau qui esquisse une rotation, le point de l'atlas qui s'allume).
 * Sans stockage disponible (navigation privée stricte), l'indice est simplement rejoué.
 */
const PREFIXE = "olr-indice-";

export function indiceDejaVu(cle: string) {
  try {
    return localStorage.getItem(PREFIXE + cle) === "1";
  } catch {
    return false;
  }
}

export function marquerIndiceVu(cle: string) {
  try {
    localStorage.setItem(PREFIXE + cle, "1");
  } catch {
    /* stockage indisponible : sans conséquence */
  }
}

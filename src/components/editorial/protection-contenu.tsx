"use client";

import { useEffect } from "react";

/**
 * Dissuasion contre la copie du design : bloque le clic droit, le glisser-déposer
 * des images et les raccourcis d'enregistrement, de code source et d'outils de dev.
 * Ce n'est pas une protection absolue (rien ne l'est dans un navigateur) :
 * le but est de décourager la copie facile.
 * La copie de texte reste possible (e-mail, coordonnées utiles aux recruteurs).
 */
export function ProtectionContenu() {
  useEffect(() => {
    const bloquer = (e: Event) => e.preventDefault();

    const glisser = (e: DragEvent) => {
      if (e.target instanceof Element && e.target.closest("img, svg, picture, video, canvas")) e.preventDefault();
    };

    const clavier = (e: KeyboardEvent) => {
      const touche = e.key.toLowerCase();
      const mod = e.ctrlKey || e.metaKey;
      const interdit =
        touche === "f12" ||
        (mod && ["s", "u", "p"].includes(touche)) || // enregistrer, code source, imprimer
        (mod && e.shiftKey && ["i", "j", "c", "k"].includes(touche)) || // outils de dev
        (e.metaKey && e.altKey && ["i", "j", "c", "u"].includes(touche)); // outils de dev (macOS)
      if (interdit) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    document.addEventListener("contextmenu", bloquer, true);
    document.addEventListener("dragstart", glisser);
    document.addEventListener("keydown", clavier, true);
    return () => {
      document.removeEventListener("contextmenu", bloquer, true);
      document.removeEventListener("dragstart", glisser);
      document.removeEventListener("keydown", clavier, true);
    };
  }, []);

  return null;
}

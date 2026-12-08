"use client";

import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState } from "react";
import { allerAEtape, ETAPES, rangEtape, type Etape } from "@/lib/visite";
import { useSectionCourante } from "./header";
import { EASE_SIGNATURE } from "./reveal-mask";

/** Boussole : l'aiguille pointe vers la suite de la visite (en bas), puis vers le haut à l'arrivée. */
function Boussole({ fin }: { fin: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0 text-accent-ink">
      <circle cx={12} cy={12} r={10.5} fill="none" stroke="currentColor" strokeOpacity={0.35} strokeWidth={1.2} />
      <g
        style={{ transformOrigin: "12px 12px", transform: `rotate(${fin ? 0 : 180}deg)`, transition: "transform 600ms var(--ease-signature)" }}
      >
        <path d="M12 3.5 14.4 12h-4.8Z" fill="currentColor" />
        <path d="M12 20.5 9.6 12h4.8Z" fill="currentColor" fillOpacity={0.3} />
      </g>
    </svg>
  );
}

/**
 * Le guide de visite : une capsule discrète en bas de l'écran, qui dit où l'on est
 * et propose l'étape suivante. Il suffit de cliquer « Étape suivante » jusqu'au bout.
 * Le bouton « Plan » ouvre la liste des étapes pour sauter directement à l'une d'elles.
 */
export function GuideVisite() {
  const t = useTranslations("visite");
  const reduce = useReducedMotion();
  const courante = useSectionCourante(true);
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);
  const [planOuvert, setPlanOuvert] = useState(false);
  const planId = `plan-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const racine = useRef<HTMLDivElement>(null);

  // Le guide arrive une fois l'accueil passé : l'accueil a ses propres boutons.
  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > window.innerHeight * 0.75));
  useEffect(() => {
    // Page rechargée en cours de lecture : l'état se lit au premier rafraîchissement d'écran.
    const id = requestAnimationFrame(() => setVisible(window.scrollY > window.innerHeight * 0.75));
    return () => cancelAnimationFrame(id);
  }, []);

  // Le plan se ferme avec Échap ou par un clic ailleurs.
  useEffect(() => {
    if (!planOuvert) return;
    const clavier = (e: KeyboardEvent) => e.key === "Escape" && setPlanOuvert(false);
    const clic = (e: PointerEvent) => {
      if (!racine.current?.contains(e.target as Node)) setPlanOuvert(false);
    };
    window.addEventListener("keydown", clavier);
    window.addEventListener("pointerdown", clic);
    return () => {
      window.removeEventListener("keydown", clavier);
      window.removeEventListener("pointerdown", clic);
    };
  }, [planOuvert]);

  const rang = courante ? ETAPES.indexOf(courante) : -1;
  const suivante: Etape | null = rang < ETAPES.length - 1 ? ETAPES[rang + 1] : null;
  const fin = courante === "contact";
  const aller = (id: string) => {
    setPlanOuvert(false);
    allerAEtape(id, reduce);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          ref={racine}
          role="navigation"
          aria-label={t("guide")}
          initial={{ opacity: 0, y: reduce ? 0 : 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduce ? 0 : 24 }}
          transition={{ duration: reduce ? 0 : 0.45, ease: EASE_SIGNATURE }}
          className="fixed inset-x-0 bottom-3 z-30 flex justify-center px-3 md:bottom-5"
        >
          <div className="relative max-w-full">
            {/* Le plan, au-dessus de la capsule */}
            <AnimatePresence>
              {planOuvert && (
                <motion.ol
                  id={planId}
                  initial={{ opacity: 0, y: reduce ? 0 : 8, scale: reduce ? 1 : 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: reduce ? 0 : 8, scale: reduce ? 1 : 0.98 }}
                  transition={{ duration: reduce ? 0 : 0.25, ease: EASE_SIGNATURE }}
                  className="verre absolute bottom-full left-1/2 mb-2 w-[min(22rem,calc(100vw-1.5rem))] origin-bottom -translate-x-1/2 space-y-0.5 rounded-[var(--r-lg)] bg-paper/85 p-2"
                >
                  {ETAPES.map((id, i) => (
                    <li key={id}>
                      <button
                        type="button"
                        onClick={() => aller(id)}
                        aria-current={id === courante ? "step" : undefined}
                        className={`flex w-full items-baseline gap-3 rounded-[var(--r-sm)] px-3 py-2 text-left transition-colors ${
                          id === courante ? "bg-ink text-paper" : "hover:bg-ink/5"
                        }`}
                      >
                        <span className={`coord shrink-0 ${id === courante ? "opacity-70" : "text-ink-soft"}`}>{String(i + 1).padStart(2, "0")}</span>
                        <span className="min-w-0">
                          <span className="block font-serif text-[1.05rem] leading-tight">{t(`etapes.${id}.titre`)}</span>
                          <span className={`block truncate text-xs ${id === courante ? "opacity-70" : "text-ink-soft"}`}>
                            {t(`etapes.${id}.quoi`)}
                          </span>
                        </span>
                      </button>
                    </li>
                  ))}
                </motion.ol>
              )}
            </AnimatePresence>

            <div className="verre flex max-w-full items-center gap-2 rounded-full bg-paper/75 py-1.5 pl-3.5 pr-1.5 md:gap-3 md:pl-4">
              <Boussole fin={fin} />
              <p aria-live="polite" className="min-w-0">
                {courante ? (
                  <>
                    <span className="coord block text-[0.625rem] uppercase leading-none text-ink-soft">
                      {t("etape")} {rangEtape(courante)}
                    </span>
                    <span className="block truncate font-serif text-[0.98rem] leading-tight">
                      {fin ? t("fin") : t(`etapes.${courante}.titre`)}
                    </span>
                  </>
                ) : (
                  <span className="block truncate font-serif text-[0.98rem] leading-tight">{t("pret")}</span>
                )}
              </p>

              <button
                type="button"
                onClick={() => setPlanOuvert((o) => !o)}
                aria-expanded={planOuvert}
                aria-controls={planId}
                aria-label={planOuvert ? t("fermerPlan") : t("plan")}
                className="coord shrink-0 rounded-full px-3 py-2 uppercase text-ink-soft transition-colors hover:bg-ink/5 hover:text-ink"
              >
                <span aria-hidden="true" className="mr-1.5">☰</span>
                <span className="hidden sm:inline">{t("plan")}</span>
              </button>

              {suivante ? (
                <button
                  type="button"
                  onClick={() => aller(suivante)}
                  className="bouton-accent label flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5"
                >
                  <span className="hidden md:inline">
                    {t(courante ? "suivanteVers" : "premiereVers", { titre: t(`etapes.${suivante}.titre`) })}
                  </span>
                  <span className="md:hidden">{courante ? t("suivanteCourt") : t("premiere")}</span>
                  <span aria-hidden="true">↓</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => aller("visite")}
                  className="bouton-verre label shrink-0 gap-2 px-4 py-2.5"
                >
                  <span aria-hidden="true">↑</span>
                  {t("retour")}
                </button>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

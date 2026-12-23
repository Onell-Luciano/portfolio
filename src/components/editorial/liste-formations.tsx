"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useRef, useState, type PointerEvent } from "react";
import { formations, type Locale } from "@/data/portfolio";
import { useFinePointer } from "@/lib/use-fine-pointer";
import { EASE_SIGNATURE } from "./reveal-mask";

const APERCU_CACHE = "inset(100% 0% 0% 0%)";
const APERCU_VISIBLE = "inset(0% 0% 0% 0%)";

type Ancrage = `${"start" | "center" | "end"}-${"above" | "below"}`;
const ANCRAGE_CLASSES: Record<Ancrage, string> = {
  "start-above": "translate-x-0 -translate-y-[calc(100%+2rem)]",
  "center-above": "-translate-x-1/2 -translate-y-[calc(100%+2rem)]",
  "end-above": "-translate-x-full -translate-y-[calc(100%+2rem)]",
  "start-below": "translate-x-0 translate-y-8",
  "center-below": "-translate-x-1/2 translate-y-8",
  "end-below": "-translate-x-full translate-y-8",
};

const avecDocument = formations.filter((f) => f.apercu);

/**
 * Liste des formations. Au survol d'une ligne qui a un justificatif, un aperçu
 * réduit du document suit le curseur, comme dans l'index des projets.
 * Le document n'est jamais ouvert en entier : seul un aperçu basse définition,
 * cadré, est publié ; l'original reste hors du site.
 */
export function ListeFormations({ locale }: { locale: Locale }) {
  const t = useTranslations("parcours");
  const finePointer = useFinePointer();
  const reduce = useReducedMotion();

  const [actif, setActif] = useState<string | null>(null);
  // Écrans tactiles : pas de survol, on déplie l'aperçu sous la ligne touchée.
  const [ouvert, setOuvert] = useState<string | null>(null);
  const [ancrage, setAncrage] = useState<Ancrage>("center-above");
  const ancrageRef = useRef<Ancrage>("center-above");

  // Aperçu qui suit le curseur avec inertie.
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 25 });
  const sy = useSpring(y, { stiffness: 200, damping: 25 });
  const rotate = useSpring(useTransform(useVelocity(sx), [-2400, 2400], [-5, 5]), { stiffness: 200, damping: 25 });

  const suivre = (e: PointerEvent, saut = false) => {
    if (e.pointerType !== "mouse") return;
    x.set(e.clientX);
    y.set(e.clientY);
    if (saut) {
      sx.jump(e.clientX);
      sy.jump(e.clientY);
    }
    // Au-dessus du curseur, jamais sur la ligne survolée ; bascule près des bords.
    const h = e.clientX < 240 ? "start" : e.clientX > window.innerWidth - 240 ? "end" : "center";
    const v = e.clientY < 340 ? "below" : "above";
    const suivant: Ancrage = `${h}-${v}`;
    if (suivant !== ancrageRef.current) {
      ancrageRef.current = suivant;
      setAncrage(suivant);
    }
  };

  return (
    <div>
      {avecDocument.length > 0 && (
        <p className="label mt-3 text-ink-soft md:text-right">
          {t.rich(finePointer ? "hintDocument" : "hintDocumentTactile", {
            point: () => <span aria-hidden="true" className="mx-0.5 inline-block size-1.5 rounded-full bg-accent align-middle" />,
          })}
        </p>
      )}

      <ol
        className="mt-6"
        onPointerEnter={(e) => suivre(e, true)}
        onPointerMove={(e) => suivre(e)}
        onPointerLeave={() => setActif(null)}
      >
        {formations.map((f) => {
          const aDocument = Boolean(f.apercu);
          const tactile = aDocument && !finePointer;
          const deplie = tactile && ouvert === f.id;
          // Le dernier mot et la pastille restent ensemble : jamais de point orphelin.
          const mots = f.titre[locale].split(" ");
          const dernierMot = mots.pop();
          const contenu = (
            <>
              <span className="label block text-ink-soft md:col-span-2">{f.periode[locale]}</span>
              <span
                className={`block font-serif text-[clamp(1.15rem,1.4vw,1.4rem)] leading-snug transition-colors duration-200 group-hover:text-accent md:col-span-4 ${deplie ? "text-accent" : ""}`}
              >
                {aDocument ? (
                  <>
                    {mots.length > 0 && `${mots.join(" ")} `}
                    <span className="whitespace-nowrap">
                      {dernierMot}
                      <span aria-hidden="true" className="ml-2 inline-block size-1.5 rounded-full bg-accent align-middle" />
                    </span>
                  </>
                ) : (
                  f.titre[locale]
                )}
              </span>
              <span className="block text-sm text-ink-soft md:col-span-4">{f.institution[locale]}</span>
              <span className="label flex items-center justify-between gap-3 text-sage md:col-span-2 md:block md:text-right">
                {f.type[locale]}
                {tactile && (
                  <span className="flex items-center gap-1.5 text-ink-soft md:hidden">
                    {t(deplie ? "masquerDocument" : "voirDocument")}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 12 12"
                      className={`size-3 transition-transform duration-300 ${deplie ? "rotate-180" : ""}`}
                    >
                      <path d="M2 4.5 6 8.5 10 4.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
                    </svg>
                  </span>
                )}
              </span>
            </>
          );
          const classesLigne = `-mx-3 grid w-[calc(100%+1.5rem)] gap-y-1.5 rounded-[var(--r-lg)] px-3 py-5 text-left md:-mx-5 md:w-[calc(100%+2.5rem)] md:grid-cols-12 md:items-baseline md:gap-x-8 md:px-5 ${
            aDocument
              ? "group transition-[background-color,box-shadow] duration-300 hover:bg-[var(--verre-fond-fort)] hover:shadow-[inset_0_1px_0_var(--verre-reflet),0_0_0_0.5px_var(--verre-trait),var(--verre-ombre)]"
              : ""
          } ${deplie ? "bg-[var(--verre-fond-fort)]" : ""}`;
          return (
            <li
              key={f.id}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActif(aDocument ? f.id : null)}
              className="border-t border-rule"
            >
              {tactile ? (
                <button
                  type="button"
                  aria-expanded={deplie}
                  aria-controls={`apercu-${f.id}`}
                  onClick={() => setOuvert(deplie ? null : f.id)}
                  className={`${classesLigne} cursor-pointer`}
                >
                  {contenu}
                </button>
              ) : (
                <div className={classesLigne}>{contenu}</div>
              )}

              {/* Tactile : aperçu réduit déplié sous la ligne */}
              {tactile && (
                <AnimatePresence initial={false}>
                  {deplie && (
                    <motion.div
                      id={`apercu-${f.id}`}
                      key="apercu"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: reduce ? 0 : 0.45, ease: EASE_SIGNATURE }}
                      className="overflow-hidden"
                    >
                      <motion.div
                        initial={{ clipPath: APERCU_CACHE }}
                        animate={{ clipPath: APERCU_VISIBLE }}
                        exit={{ clipPath: APERCU_CACHE }}
                        transition={{ duration: reduce ? 0 : 0.6, ease: EASE_SIGNATURE }}
                        className="relative mb-5 aspect-[7/5] w-full max-w-[22rem] select-none overflow-hidden rounded-[var(--r-lg)] bg-paper shadow-[0_0_0_0.5px_var(--verre-trait),var(--verre-ombre)]"
                      >
                        <Image
                          src={f.apercu!}
                          alt={t("altDocument", { titre: f.titre[locale] })}
                          fill
                          quality={60}
                          sizes="22rem"
                          draggable={false}
                          className="pointer-events-none object-cover object-top"
                        />
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </li>
          );
        })}
      </ol>

      {/* Desktop : aperçu flottant du justificatif */}
      {finePointer && avecDocument.length > 0 && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-40 select-none"
          style={{ x: reduce ? x : sx, y: reduce ? y : sy, rotate: reduce ? 0 : rotate }}
        >
          <motion.div
            animate={{ opacity: actif ? 1 : 0 }}
            transition={{ duration: 0.2 }}
            className={`w-[clamp(16rem,22vw,24rem)] transition-transform duration-500 ease-signature ${ANCRAGE_CLASSES[ancrage]}`}
          >
            <div className="relative aspect-[7/5] overflow-hidden rounded-[var(--r-lg)] bg-paper shadow-[0_0_0_0.5px_var(--verre-trait),var(--verre-ombre-haute)]">
              {avecDocument.map((f) => (
                <motion.div
                  key={f.id}
                  className="absolute inset-0 overflow-hidden"
                  initial={false}
                  animate={{ clipPath: actif === f.id ? APERCU_VISIBLE : APERCU_CACHE }}
                  transition={{ duration: reduce ? 0 : 0.6, ease: EASE_SIGNATURE }}
                  style={{ zIndex: actif === f.id ? 2 : 1 }}
                >
                  <Image
                    src={f.apercu!}
                    alt=""
                    fill
                    quality={60}
                    sizes="24rem"
                    draggable={false}
                    className="object-cover object-top"
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

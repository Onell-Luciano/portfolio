"use client";

import {
  animate,
  AnimatePresence,
  motion,
  useMotionValue,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  type AnimationPlaybackControls,
} from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { asLocale, libelleTechno, nombreTechnos, niveauLabel, niveaux, pad, projets, technologies } from "@/data/portfolio";
import { indiceDejaVu, marquerIndiceVu } from "@/lib/indice-unique";
import { Fleche } from "./carrousel-courbe";
import { EASE_SIGNATURE } from "./reveal-mask";

/** Symboles cartographiques, un par famille, dans l'ordre des données. */
const FORMES = ["cercle", "carre", "triangle", "losange", "etoile", "croix", "hexagone", "pentagone"] as const;
type Forme = (typeof FORMES)[number];

function Symbole({ forme, className = "size-3" }: { forme: Forme; className?: string }) {
  const trait = { fill: "none", stroke: "currentColor", strokeWidth: 1.3, strokeLinejoin: "round" as const };
  return (
    <svg aria-hidden="true" viewBox="0 0 12 12" className={`shrink-0 ${className}`}>
      {forme === "cercle" && <circle cx={6} cy={6} r={4.4} {...trait} />}
      {forme === "carre" && <rect x={1.8} y={1.8} width={8.4} height={8.4} {...trait} />}
      {forme === "triangle" && <path d="M6 1.4 10.8 10.2H1.2Z" {...trait} />}
      {forme === "losange" && <path d="M6 1 11 6 6 11 1 6Z" {...trait} />}
      {forme === "etoile" && <path d="M6 .9 7.5 4.3 11.1 4.6 8.4 7 9.2 10.6 6 8.7 2.8 10.6 3.6 7 .9 4.6 4.5 4.3Z" {...trait} />}
      {forme === "croix" && <path d="M2 2 10 10M10 2 2 10" {...trait} strokeLinecap="round" />}
      {forme === "hexagone" && <path d="M6 1 10.3 3.5V8.5L6 11 1.7 8.5V3.5Z" {...trait} />}
      {forme === "pentagone" && <path d="M6 1 11 4.6 9.1 10.6H2.9L1 4.6Z" {...trait} />}
    </svg>
  );
}

const N = technologies.length;
// Inclinaison des faces : égale à l'angle du voisin immédiat (360/N), nulle à 90° et 180°
// pour qu'aucune carte ne passe tête en bas, quel que soit le nombre de familles.
const INCLINAISON = 360 / N / Math.sin((4 * Math.PI) / N);
const RESSORT = { type: "spring", stiffness: 150, damping: 24 } as const;
const ANNEE = `’${String(Math.max(...projets.map((p) => p.annee))).slice(2)}`;
const boucle = (x: number, n: number) => ((((x + n / 2) % n) + n) % n) - n / 2;

/**
 * Inventaire en anneau : chaque famille est une face d'un polygone
 * qui tourne (glisser, cliquer une face, flèches ou index). La famille
 * placée en haut est détaillée à côté, toutes ses technologies listées
 * avec leur niveau quand il est connu (aucun niveau n'est déduit).
 */
export function InventaireTechnos() {
  const t = useTranslations("inventaire");
  const locale = asLocale(useLocale());
  const reduce = useReducedMotion();

  const pos = useMotionValue(0);
  const anneau = useRef<HTMLDivElement>(null);
  const cartes = useRef<(HTMLButtonElement | null)[]>([]);
  const anim = useRef<AnimationPlaybackControls | null>(null);
  const [cote, setCote] = useState(0);
  const [actif, setActif] = useState(0);
  const actifRef = useRef(0);

  useLayoutEffect(() => {
    const el = anneau.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setCote(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const dessiner = useCallback(
    (p: number) => {
      if (!cote) return;
      const rayon = cote * (cote < 520 ? 0.37 : 0.355);
      for (let i = 0; i < N; i++) {
        const el = cartes.current[i];
        if (!el) continue;
        const a = (boucle(i - p, N) * 2 * Math.PI) / N; // 0 = en haut
        const x = rayon * Math.sin(a);
        const y = -rayon * Math.cos(a);
        // Les faces suivent le polygone sans jamais passer tête en bas
        const r = INCLINAISON * Math.sin(2 * a);
        const face = Math.max(0, Math.cos(a));
        const s = 0.9 + 0.22 * face ** 4;
        el.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${r.toFixed(2)}deg) perspective(800px) rotateX(${(16 + 10 * (1 - face)).toFixed(1)}deg) scale(${s.toFixed(3)})`;
        el.style.opacity = String(0.55 + 0.45 * ((Math.cos(a) + 1) / 2) ** 1.5);
        el.style.zIndex = String(Math.round(face * 10));
      }
    },
    [cote],
  );

  useEffect(() => dessiner(pos.get()), [dessiner, pos]);

  // Indice, une seule fois : à la première apparition, l'anneau esquisse une rotation
  // puis revient, pour montrer qu'il se fait tourner. Toute interaction l'interrompt.
  const visible = useInView(anneau, { once: true, amount: 0.5 });
  const touche = useRef(false);
  useEffect(() => {
    if (!visible || !cote || reduce || indiceDejaVu("anneau")) return;
    const minuteur = window.setTimeout(() => {
      if (touche.current) return;
      marquerIndiceVu("anneau");
      const p = pos.get();
      anim.current = animate(pos, [p, p + 0.42, p], { duration: 1.6, ease: "easeInOut", times: [0, 0.45, 1] });
    }, 700);
    return () => window.clearTimeout(minuteur);
  }, [visible, cote, reduce, pos]);
  useMotionValueEvent(pos, "change", (p) => {
    dessiner(p);
    const i = ((Math.round(p) % N) + N) % N;
    if (i !== actifRef.current) {
      actifRef.current = i;
      setActif(i);
    }
  });

  const vers = (cible: number) => {
    touche.current = true;
    anim.current?.stop();
    anim.current = animate(pos, cible, reduce ? { duration: 0 } : RESSORT);
  };
  const allerA = (i: number) => {
    const p = pos.get();
    vers(Math.round(p + boucle(i - p, N)));
  };

  // Petit écran : la liste des outils est sous l'anneau. Après un choix (carte touchée,
  // famille choisie), on l'amène à l'écran si elle est hors de vue, pour qu'on voie tout de suite les outils.
  const detail = useRef<HTMLDivElement>(null);
  const montrerDetail = () => {
    if (window.matchMedia("(min-width: 64rem)").matches) return;
    window.setTimeout(() => {
      const el = detail.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.top > window.innerHeight * 0.6 || r.top < 0) {
        el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      }
    }, reduce ? 0 : 380);
  };

  // Glisser : l'anneau suit l'angle du pointeur autour du centre
  const glisse = useRef<{ a: number; p: number; carte: number | null; bouge: boolean } | null>(null);
  const angle = (e: PointerEvent) => {
    const r = anneau.current!.getBoundingClientRect();
    return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2));
  };
  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    touche.current = true;
    anim.current?.stop();
    const carte = (e.target as HTMLElement).closest<HTMLElement>("[data-carte]")?.dataset.carte;
    glisse.current = { a: angle(e), p: pos.get(), carte: carte ? Number(carte) : null, bouge: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const s = glisse.current;
    if (!s) return;
    let da = angle(e) - s.a;
    if (da > Math.PI) da -= 2 * Math.PI;
    if (da < -Math.PI) da += 2 * Math.PI;
    if (Math.abs(da) > 0.04) s.bouge = true;
    if (s.bouge) pos.set(s.p - (da * N) / (2 * Math.PI));
  };
  const onUp = () => {
    const s = glisse.current;
    glisse.current = null;
    if (!s) return;
    if (!s.bouge) {
      if (s.carte !== null) {
        allerA(s.carte);
        montrerDetail();
      }
      return;
    }
    const elan = Math.max(-1.5, Math.min(1.5, pos.getVelocity() * 0.2));
    vers(Math.round(pos.get() + elan));
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") allerA(actifRef.current + 1);
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") allerA(actifRef.current - 1);
    else return;
    e.preventDefault();
  };

  const groupe = technologies[actif];
  const forme = FORMES[actif % FORMES.length];
  const avecNiveaux = groupe.items.some((item) => niveaux[item]);

  return (
    <div className="carte-papier overflow-hidden rounded-[var(--r-xl)] border border-carte-trait/25 shadow-[inset_0_1px_0_var(--verre-reflet),var(--verre-ombre)]">
      {/* En-tête de légende */}
      <div className="coord flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-carte-trait/25 px-5 py-3 uppercase md:px-8">
        <p className="text-ink">{t("legende")}</p>
        <p className="text-ink-soft">{t("resume", { count: nombreTechnos, groups: technologies.length })}</p>
      </div>

      <div className="grid gap-y-10 px-5 py-8 md:px-8 md:py-10 lg:grid-cols-12 lg:gap-x-10">
        {/* L'anneau */}
        <div role="region" aria-roledescription="carousel" aria-label={t("anneau")} className="lg:col-span-7">
          <div
            ref={anneau}
            tabIndex={0}
            onKeyDown={onKey}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            className="relative mx-auto aspect-square w-full max-w-[44rem] cursor-grab touch-pan-y select-none outline-offset-8 active:cursor-grabbing"
          >
            {/* Repères de géomètre */}
            <svg aria-hidden="true" viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full text-carte-trait">
              <circle cx={50} cy={50} r={35.5} fill="none" stroke="currentColor" strokeOpacity={0.12} strokeDasharray="0.4 1.2" strokeWidth={0.25} />
              <circle cx={50} cy={50} r={14} fill="none" stroke="currentColor" strokeOpacity={0.1} strokeWidth={0.2} />
              <path d="M50 2v6M50 92v6M2 50h6M92 50h6" stroke="currentColor" strokeOpacity={0.3} strokeWidth={0.25} />
            </svg>

            {/* Centre */}
            <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">
              <div>
                <p className="font-sans text-[clamp(0.85rem,2.4vw,1.6rem)] font-semibold uppercase tracking-[-0.01em]">
                  {t("centre")} {ANNEE}
                </p>
                <p className="coord mt-1 hidden uppercase text-ink-soft sm:block">
                  {pad(nombreTechnos)} {t("technos")} · {pad(N)} {t("familles")}
                </p>
              </div>
            </div>

            {technologies.map((g, i) => {
              const f = FORMES[i % FORMES.length];
              return (
                <button
                  key={g.categorie.en}
                  ref={(el) => {
                    cartes.current[i] = el;
                  }}
                  type="button"
                  data-carte={i}
                  tabIndex={-1}
                  aria-label={`${g.categorie[locale]} (${g.items.length})`}
                  className={`absolute left-1/2 top-1/2 flex aspect-[4/3] w-[27%] flex-col overflow-hidden rounded-[var(--r-md)] border bg-paper p-2.5 text-left shadow-[inset_0_1px_0_var(--verre-reflet),var(--verre-ombre-haute)] transition-colors duration-300 sm:w-[27%] sm:p-3.5 ${
                    i === actif ? "border-ink" : "border-[color:var(--verre-bord)]"
                  }`}
                  style={{ transform: "translate(-50%, -50%)", opacity: 0 }}
                >
                  <span className="flex items-center justify-between gap-2 text-carte-secondaire">
                    <Symbole forme={f} className="size-3" />
                    <span className="coord text-ink-soft">{pad(g.items.length)}</span>
                  </span>
                  <span className="mt-1.5 font-serif text-[clamp(0.68rem,1.5vw,1.15rem)] leading-tight text-ink">{g.categorie[locale]}</span>
                  <span
                    aria-hidden="true"
                    className="mt-2 hidden overflow-hidden text-[0.62rem] leading-[1.45] text-ink-soft [mask-image:linear-gradient(#000_60%,transparent)] sm:block"
                  >
                    {g.items.join(" · ")}
                  </span>
                  <span aria-hidden="true" className="coord mt-auto hidden pt-1 text-[0.55rem] uppercase text-ink-soft sm:block">
                    Fam. {pad(i + 1)}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="mt-4 flex items-center justify-between gap-4">
            <p className="coord uppercase text-ink-soft">{t("indice")}</p>
            <div className="flex gap-2">
              <Fleche label={t("precedent")} onClick={() => allerA(actifRef.current - 1)}>
                ←
              </Fleche>
              <Fleche label={t("suivant")} onClick={() => allerA(actifRef.current + 1)}>
                →
              </Fleche>
            </div>
          </div>
        </div>

        {/* Index des familles + détail de la famille en tête */}
        {/* Petit écran : les outils de la famille choisie viennent juste sous l'anneau, avant l'index */}
        <div className="flex flex-col lg:col-span-5">
          <ol className="coord order-2 mt-8 flex flex-wrap gap-x-2 gap-y-2 uppercase lg:order-1 lg:mt-0 lg:flex-col lg:items-end lg:gap-x-5 lg:gap-y-1.5">
            {technologies.map((g, i) => (
              <li key={g.categorie.en}>
                <button
                  type="button"
                  onClick={() => {
                    allerA(i);
                    montrerDetail();
                  }}
                  aria-current={i === actif ? "true" : undefined}
                  className={`rounded-full px-3 py-1 transition-colors duration-300 ${i === actif ? "bg-ink text-paper" : "text-ink-soft hover:bg-ink/5 hover:text-ink"}`}
                >
                  {pad(i + 1)} {g.categorie[locale]}
                </button>
              </li>
            ))}
          </ol>

          <div ref={detail} className="order-1 scroll-mt-24 lg:order-2">
            <AnimatePresence mode="wait" initial={false}>
              <motion.section
                key={actif}
                aria-labelledby="techno-actif"
                aria-live="polite"
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: EASE_SIGNATURE }}
                className="border-t border-carte-trait/25 pt-6 lg:mt-10"
              >
                <h3 id="techno-actif" className="flex items-center gap-2.5 text-carte-secondaire">
                  <Symbole forme={forme} className="size-3.5" />
                  <span className="label">{groupe.categorie[locale]}</span>
                  <span className="coord text-ink-soft">({pad(groupe.items.length)})</span>
                </h3>
                {groupe.note && <p className="mt-2 max-w-[42ch] text-sm text-ink-soft">{groupe.note[locale]}</p>}

                <ul
                  className={`tech-list mt-4 ${avecNiveaux ? "" : "columns-2 gap-x-6 border-t border-carte-trait/15 pt-1"}`}
                >
                  {groupe.items.map((item) => {
                    const niveau = niveaux[item];
                    return (
                      <li
                        key={item}
                        className={`tech flex break-inside-avoid items-baseline gap-2.5 py-1 ${niveau === "expert" ? "text-accent-ink" : "text-ink"}`}
                      >
                        <Symbole forme={forme} className="size-2 self-center text-carte-secondaire" />
                        <span className={`font-serif text-[1.05rem] leading-snug ${niveau === "expert" ? "italic" : ""}`}>{libelleTechno(item, locale)}</span>
                        {niveau && (
                          <>
                            {/* Points de conduite, comme dans un index d'atlas */}
                            <span aria-hidden="true" className="min-w-4 flex-1 translate-y-[-0.2em] border-b border-dotted border-ink/30" />
                            <span className="coord shrink-0 uppercase text-ink-soft">{niveauLabel[niveau][locale]}</span>
                          </>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </motion.section>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Inventaire complet pour les lecteurs d'écran : rien ne dépend de la rotation */}
      <div className="sr-only">
        {technologies.map((g) => (
          <section key={g.categorie.en}>
            <h3>{g.categorie[locale]}</h3>
            <ul>
              {g.items.map((item) => (
                <li key={item}>
                  {libelleTechno(item, locale)}
                  {niveaux[item] ? ` — ${niveauLabel[niveaux[item]][locale]}` : ""}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

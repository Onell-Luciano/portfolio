"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { asLocale, domainesCouleurs, experiences, getProjet, pad } from "@/data/portfolio";
import { Link } from "@/i18n/navigation";
import { EASE_SIGNATURE } from "./reveal-mask";

const N = experiences.length;
const PAS = 34; // degrés entre deux cartes sur le tambour
const PAR_CARTE = 18; // hauteur de défilement par expérience, en svh (court : le parcours se lit vite)

const nomCourt = (role: string) => role.split(" · ")[0];

/**
 * Le parcours sur un tambour vertical : chaque expérience est une carte
 * posée sur un cylindre horizontal qui tourne au fil du défilement.
 * À gauche, l'expérience au premier plan ; à droite, l'index complet.
 */
export function TambourExperiences() {
  const t = useTranslations("parcours");
  const locale = asLocale(useLocale());
  const reduce = useReducedMotion();

  const piste = useRef<HTMLDivElement>(null);
  const tambour = useRef<HTMLDivElement>(null);
  const cartes = useRef<(HTMLDivElement | null)[]>([]);
  const [dim, setDim] = useState<{ l: number; h: number } | null>(null);
  const [actif, setActif] = useState(0);
  const actifRef = useRef(0);

  const { scrollYProgress } = useScroll({ target: piste, offset: ["start start", "end end"] });
  const lisse = useSpring(scrollYProgress, { stiffness: 160, damping: 30, mass: 0.35 });
  const source = reduce ? scrollYProgress : lisse;
  const avancement = useTransform(source, (v) => `scaleX(${v})`);

  useLayoutEffect(() => {
    const el = tambour.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setDim({ l: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const largeur = dim ? Math.min(dim.l, 34 * 16, dim.h * 1.35) : 0;
  const hauteur = largeur * 0.6;
  const rayon = (hauteur / 2 / Math.tan(((PAS / 2) * Math.PI) / 180)) * 1.08;

  const dessiner = useCallback(
    (v: number) => {
      if (!dim) return;
      const p = v * (N - 1);
      for (let i = 0; i < N; i++) {
        const el = cartes.current[i];
        if (!el) continue;
        const theta = -(i - p) * PAS;
        const a = Math.abs(theta);
        if (a > 60) {
          el.style.visibility = "hidden";
          continue;
        }
        el.style.visibility = "visible";
        el.style.transform = `rotateX(${theta.toFixed(2)}deg) translateZ(${rayon.toFixed(1)}px)`;
        el.style.opacity = String(Math.max(0, Math.min(1, (60 - a) / 22)));
        el.style.filter = a > 6 ? `grayscale(${Math.min(1, a / 50).toFixed(2)})` : "none";
      }
      const i = Math.min(N - 1, Math.max(0, Math.round(p)));
      if (i !== actifRef.current) {
        actifRef.current = i;
        setActif(i);
      }
    },
    [dim, rayon],
  );

  useEffect(() => dessiner(source.get()), [dessiner, source]);
  useMotionValueEvent(source, "change", dessiner);

  const allerA = (i: number) => {
    const el = piste.current;
    if (!el) return;
    const haut = el.getBoundingClientRect().top + window.scrollY;
    const course = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: haut + (course * i) / (N - 1) + 2, behavior: reduce ? "auto" : "smooth" });
  };

  const e = experiences[actif];

  return (
    <>
      <div ref={piste} className="relative" style={{ height: `calc(100svh + ${(N - 1) * PAR_CARTE}svh)` }}>
        <div className="sticky top-0 flex h-svh flex-col pb-20 pt-24 md:pb-24 md:pt-28">
          <div className="grid min-h-0 flex-1 grid-rows-[minmax(0,0.9fr)_minmax(0,1fr)] gap-y-6 md:grid-cols-12 md:grid-rows-1 md:gap-x-8">
            {/* Le tambour */}
            <div
              ref={tambour}
              aria-hidden="true"
              className="relative min-h-0 overflow-hidden md:order-2 md:col-span-5 md:overflow-visible"
              style={{ perspective: `${Math.max(900, rayon * 3.2)}px` }}
            >
              {dim && (
                <div className="scene-3d absolute left-1/2 top-1/2 size-0" style={{ transform: `translateZ(${-rayon}px)` }}>
                  {experiences.map((x, i) => {
                    const projet = getProjet(x.projets[0]);
                    const visuel = projet?.visuels[0];
                    return (
                      <div
                        key={x.id}
                        ref={(el) => {
                          cartes.current[i] = el;
                        }}
                        className="face-3d absolute overflow-hidden rounded-[var(--r-xl)] border border-[color:var(--verre-bord)] bg-paper shadow-[inset_0_1px_0_var(--verre-reflet),0_0_0_0.5px_var(--verre-trait),var(--verre-ombre-haute)]"
                        style={{ width: largeur, height: hauteur, left: -largeur / 2, top: -hauteur / 2, visibility: "hidden" }}
                      >
                        {visuel ? (
                          <Image quality={60}
                            src={visuel.src}
                            alt=""
                            width={visuel.largeur}
                            height={visuel.hauteur}
                            sizes="(min-width: 768px) 36vw, 88vw"
                            className="h-full w-full object-cover object-top"
                          />
                        ) : (
                          <div className="carte-papier carte-grille-fond flex h-full flex-col justify-between p-4 md:p-5" style={{ ["--grille-pas" as string]: "10%" }}>
                            <div className="flex items-start justify-between gap-3">
                              <span className="font-sans text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-none tracking-[-0.05em]">
                                {pad(i + 1)}
                              </span>
                              <span className="flex gap-1.5 pt-1">
                                {projet?.domaines.map((d) => (
                                  <span key={d} className="inline-block size-2.5 rounded-full" style={{ background: domainesCouleurs[d] }} />
                                ))}
                              </span>
                            </div>
                            <div>
                              <p className="font-serif text-[clamp(1rem,1.8vw,1.4rem)] leading-tight">{nomCourt(x.role[locale])}</p>
                              <p className="coord mt-2 truncate uppercase text-ink-soft">{x.stack.join(" · ")}</p>
                            </div>
                          </div>
                        )}
                        <p className="coord verre absolute inset-x-2 bottom-2 truncate rounded-full px-3.5 py-1.5 uppercase text-ink-soft">
                          {x.structure[locale]}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Expérience au premier plan */}
            <div className="flex min-h-0 flex-col justify-center md:order-1 md:col-span-4">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={e.id}
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.32, ease: EASE_SIGNATURE }}
                >
                  <p className={`label ${e.enCours ? "text-accent-ink" : "text-ink-soft"}`}>
                    {pad(actif + 1)} / {pad(N)} — {e.periode[locale]}
                  </p>
                  <h4 className="mt-3 font-sans text-[clamp(1.5rem,2.6vw,2.6rem)] font-semibold uppercase leading-[0.95] tracking-[-0.015em]">
                    {nomCourt(e.role[locale])}
                  </h4>
                  {e.role[locale].includes(" · ") && (
                    <p className="mt-2 font-serif text-lg italic leading-snug">{e.role[locale].split(" · ").slice(1).join(" · ")}</p>
                  )}
                  <p className="mt-2 text-sm text-sage">{e.structure[locale]}</p>
                  <p className="mt-4 line-clamp-4 text-sm leading-relaxed text-ink-soft md:line-clamp-none">{e.description[locale]}</p>
                  <p className="label mt-3 text-ink-soft">{e.stack.join(" · ")}</p>
                  <ul className="mt-4 space-y-1">
                    {e.projets.map((id) => {
                      const p = getProjet(id);
                      if (!p) return null;
                      return (
                        <li key={id}>
                          <Link
                            href={`/projets/${id}`}
                            transitionTypes={["nav-forward"]}
                            className="draw-underline font-serif italic hover:text-accent-ink"
                          >
                            <span className="sr-only">{t("seeProject")} : </span>
                            {pad(p.numero)} {p.titre[locale]}&nbsp;<span aria-hidden="true">→</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Index */}
            <nav aria-label={t("index")} className="hidden min-h-0 md:order-3 md:col-span-3 md:flex md:flex-col md:justify-center">
              <ol className="coord space-y-1.5 text-right uppercase">
                {experiences.map((x, i) => (
                  <li key={x.id}>
                    <button
                      type="button"
                      onClick={() => allerA(i)}
                      aria-current={i === actif ? "step" : undefined}
                      className={`max-w-full truncate rounded-full px-3 py-1 transition-colors duration-300 ${i === actif ? "bg-ink text-paper" : "text-ink-soft hover:bg-ink/5 hover:text-ink"}`}
                    >
                      {nomCourt(x.role[locale])} <span className="tabular-nums">{pad(i + 1)}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </nav>
          </div>

          {/* Indice et avancement */}
          <div className="mt-4 flex items-center gap-4">
            <p className="coord shrink-0 uppercase text-ink-soft">
              <span aria-hidden="true">↓ </span>
              {t("indice")}
            </p>
            <div aria-hidden="true" className="h-[3px] flex-1 overflow-hidden rounded-full bg-rule">
              <motion.div className="h-full origin-left rounded-full bg-ink" style={{ transform: avancement }} />
            </div>
            <p className="coord shrink-0 tabular-nums text-ink-soft">
              {pad(actif + 1)} / {pad(N)}
            </p>
          </div>
        </div>
      </div>

      {/* Parcours complet, pour les lecteurs d'écran */}
      <ol className="sr-only">
        {experiences.map((x) => (
          <li key={x.id}>
            {x.periode[locale]} — {x.role[locale]}, {x.structure[locale]}. {x.description[locale]} ({x.stack.join(", ")})
          </li>
        ))}
      </ol>
    </>
  );
}

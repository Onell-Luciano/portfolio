"use client";

import { useReducedMotion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { asLocale, disciplines, domaineLabel, getProjet, pad, profil, type Domaine } from "@/data/portfolio";
import { Link } from "@/i18n/navigation";
import { MotifDiscipline } from "./motif-discipline";

/** Teintes de domaine du thème sombre : la bande est toujours de nuit. */
const NUIT: Record<Domaine, string> = {
  IA: "#6fae95",
  Data: "#97a6c0",
  "Full-Stack": "#86a6e8",
  GIS: "#d6a93a",
  Mobile: "#b896c0",
};

const DUREE = 7; // secondes par discipline, identique pour les quatre
const N = disciplines.length;

/**
 * Les quatre disciplines à parts égales, en carrousel « glitch » :
 * titre monumental qui se brouille au changement, mot fantôme en fond,
 * motif génératif propre à chaque discipline, trois repères, onglets.
 * Avance seule (7 s), se met en pause au clavier, hors écran, sur demande,
 * et jamais en mouvement réduit.
 */
export function Disciplines({ numero }: { numero: string }) {
  const t = useTranslations("disciplines");
  const tn = useTranslations("nav");
  const locale = asLocale(useLocale());
  const reduce = useReducedMotion();

  const [actif, setActif] = useState(0);
  const [tour, setTour] = useState(0); // relance glitch et minuterie, même sur la même discipline
  const [pauseDemandee, setPauseDemandee] = useState(false);
  const [focus, setFocus] = useState(false);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const depart = useRef<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const enPause = pauseDemandee || focus || !visible || !!reduce;
  const aller = (i: number) => {
    setActif(((i % N) + N) % N);
    setTour((n) => n + 1);
  };

  const d = disciplines[actif];
  const couleur = NUIT[d.domaine];
  const projetsD = d.projets.map(getProjet).filter((p) => !!p);
  const croisements = [...new Set(projetsD.flatMap((p) => p.domaines))].filter((x) => x !== d.domaine);
  const [l1, l2] = d.titreLong[locale];
  const glitch = reduce ? "" : "glitch-actif";

  // Balayage horizontal (tactile ou souris) : précédent / suivant
  const onDown = (e: PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    depart.current = e.clientX;
  };
  const onUp = (e: PointerEvent) => {
    if (depart.current === null) return;
    const dx = e.clientX - depart.current;
    depart.current = null;
    if (Math.abs(dx) > 60) aller(actif + (dx < 0 ? 1 : -1));
  };

  return (
    <section
      ref={ref}
      id="disciplines"
      aria-labelledby="disciplines-title"
      className="bande-nuit relative isolate overflow-hidden"
      style={{ "--d": couleur } as CSSProperties}
      onFocus={() => setFocus(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocus(false);
      }}
    >
      <div aria-hidden="true" className="balayage pointer-events-none absolute inset-0 -z-10" />

      {/* Mot fantôme : deux copies pour une dérive sans couture */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[22%] -z-10 overflow-hidden md:top-[26%]">
        <p
          key={actif}
          className="fantome inline-flex whitespace-nowrap font-sans text-[clamp(7rem,24vw,22rem)] font-extrabold uppercase leading-none tracking-[-0.05em]"
        >
          {[0, 1].map((k) => (
            <span key={k} className="pr-[0.3em]">
              {d.fantome[locale]} · {d.fantome[locale]} ·{" "}
            </span>
          ))}
        </p>
      </div>

      {/* Motif génératif de la discipline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[18%] top-[30%] -z-10 aspect-square w-[88vw] opacity-30 sm:opacity-40 md:right-[3%] md:top-1/2 md:w-[min(42vw,640px)] md:-translate-y-1/2 md:opacity-60"
        style={{ color: couleur }}
      >
        <MotifDiscipline key={`${actif}-${tour}`} motif={d.motif} className="h-full w-full" />
      </div>

      <div className="px-page py-section-lg">
        {/* En-tête de section, version nuit */}
        <header className="grid gap-y-5 md:grid-cols-12 md:items-end md:gap-x-8">
          <p className="label text-[color:var(--bn-doux)] md:col-span-2">
            ({numero}) {tn("disciplines")}
          </p>
          <div className="md:col-span-10">
            <h2 id="disciplines-title" className="max-w-[22ch] font-serif text-[clamp(1.75rem,3.4vw,3.25rem)] font-light leading-[1.05] tracking-[-0.02em]">
              {t("title")}
            </h2>
            <p className="mt-4 max-w-[52ch] text-[color:var(--bn-doux)]">{profil.vision[locale]}</p>
          </div>
        </header>

        {/* La diapositive */}
        <div
          role="group"
          aria-roledescription={t("carrousel")}
          aria-label={t("carrousel")}
          className="mt-14 touch-pan-y select-none md:mt-20"
          onPointerDown={onDown}
          onPointerUp={onUp}
          onPointerCancel={() => (depart.current = null)}
        >
          <div
            role="group"
            aria-roledescription={t("diapositive")}
            aria-label={`${pad(actif + 1)} / ${pad(N)} — ${domaineLabel[d.domaine][locale]}`}
            aria-live={enPause ? "polite" : "off"}
          >
            <p className="coord flex items-center gap-3 uppercase text-[color:var(--bn-doux)]">
              <span aria-hidden="true" className="inline-block size-2" style={{ background: couleur }} />
              {t("discipline")} {pad(actif + 1)} / {pad(N)}
              <span aria-hidden="true" className="h-px w-10 bg-[color:var(--bn-trait)]" />
              <span style={{ color: couleur }}>{domaineLabel[d.domaine][locale]}</span>
            </p>

            <h3
              key={`${actif}-${tour}`}
              className="mt-6 font-sans text-[clamp(2.6rem,9.6vw,9rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.05em]"
            >
              <span className={`glitch ${glitch}`} data-texte={l1}>
                {l1}
              </span>
              <br />
              <span className={`glitch ${glitch} md:pl-[8vw]`} data-texte={l2} style={{ animationDelay: "60ms" }}>
                {l2}
              </span>
            </h3>

            <p className="mt-7 max-w-[46ch] text-lg leading-snug text-[color:var(--bn-encre)] md:text-xl">
              <span className="font-serif italic" style={{ color: couleur }}>
                {d.competence.titre[locale]}
              </span>{" "}
              — {d.competence.texte[locale]}
            </p>

            {/* Trois repères, comme des jalons */}
            <dl className="mt-12 grid gap-x-10 gap-y-8 border-t border-[color:var(--bn-trait)] pt-6 sm:grid-cols-3 md:mt-16 md:max-w-[min(100%,62rem)]">
              <div>
                <dt className="coord uppercase text-[color:var(--bn-doux)]">
                  {t("repere")} 01 — {t("outils")}
                </dt>
                <dd className="mt-3">
                  <ul className="space-y-1.5">
                    {d.technos.map((x) => (
                      <li key={x} className="flex items-center gap-2.5">
                        <span aria-hidden="true" className="h-px w-3" style={{ background: couleur }} />
                        {x}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div>
                <dt className="coord uppercase text-[color:var(--bn-doux)]">
                  {t("repere")} 02 — {t("projets")}
                </dt>
                <dd className="mt-3">
                  <ul className="space-y-1.5">
                    {projetsD.map((p) => (
                      <li key={p.id}>
                        <Link
                          href={`/projets/${p.id}`}
                          transitionTypes={["nav-forward"]}
                          className="draw-underline font-serif italic hover:text-[color:var(--d)]"
                        >
                          <span className="coord not-italic text-[color:var(--bn-doux)]">{pad(p.numero)}</span> {p.titre[locale]}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div>
                <dt className="coord uppercase text-[color:var(--bn-doux)]">
                  {t("repere")} 03 — {t("croisements")}
                </dt>
                <dd className="mt-3 flex flex-wrap gap-2">
                  {croisements.map((x) => (
                    <span key={x} className="coord inline-flex items-center gap-2 border border-[color:var(--bn-trait)] px-2.5 py-1.5 uppercase">
                      <span aria-hidden="true" className="inline-block size-1.5 rounded-full" style={{ background: NUIT[x] }} />
                      {domaineLabel[d.domaine][locale]} × {domaineLabel[x][locale]}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Onglets : chaque discipline a la même place, la même durée */}
        <div className="mt-14 flex flex-col gap-4 md:mt-20 md:flex-row md:items-end md:justify-between">
          <div role="tablist" aria-label={t("carrousel")} className="grid grid-cols-2 gap-2 sm:grid-cols-4 md:w-[min(100%,46rem)]">
            {disciplines.map((x, k) => {
              const estActif = k === actif;
              return (
                <button
                  key={x.domaine}
                  type="button"
                  role="tab"
                  aria-selected={estActif}
                  onClick={() => aller(k)}
                  className={`group relative overflow-hidden border px-3 pb-3 pt-2.5 text-left transition-colors duration-300 ${
                    estActif ? "border-[color:var(--bn-encre)] bg-[color:var(--bn-encre)] text-[color:var(--bn-fond)]" : "border-[color:var(--bn-trait)] hover:border-[color:var(--bn-doux)]"
                  }`}
                >
                  <span className="coord block uppercase opacity-70">{pad(k + 1)}</span>
                  <span className="label mt-1 block font-medium">{domaineLabel[x.domaine][locale]}</span>
                  <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-[color:var(--bn-trait)]">
                    {estActif && (
                      <span
                        key={tour}
                        className="progression block h-full"
                        data-pause={enPause}
                        style={{ background: NUIT[x.domaine], "--duree": `${DUREE}s` } as CSSProperties}
                        onAnimationEnd={() => !enPause && aller(actif + 1)}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <BoutonNuit label={t("precedent")} onClick={() => aller(actif - 1)}>
              ←
            </BoutonNuit>
            <BoutonNuit label={t("suivant")} onClick={() => aller(actif + 1)}>
              →
            </BoutonNuit>
            {!reduce && (
              <button
                type="button"
                onClick={() => setPauseDemandee((v) => !v)}
                aria-pressed={pauseDemandee}
                className="coord ml-2 border border-[color:var(--bn-trait)] px-3 py-2.5 uppercase hover:border-[color:var(--bn-doux)]"
              >
                {pauseDemandee ? `▶ ${t("lecture")}` : `❚❚ ${t("pause")}`}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function BoutonNuit({ label, onClick, children }: { label: string; onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid size-11 place-items-center border border-[color:var(--bn-trait)] font-serif text-lg transition-colors hover:border-[color:var(--bn-encre)] hover:bg-[color:var(--bn-encre)] hover:text-[color:var(--bn-fond)]"
    >
      <span aria-hidden="true">{children}</span>
    </button>
  );
}

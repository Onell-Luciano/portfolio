"use client";

import { useTranslations } from "next-intl";
import { domaineLabel, domainesCouleurs, pad, projets, type Domaine, type Locale } from "@/data/portfolio";

const DOMAINES = Object.keys(domainesCouleurs) as Domaine[];

/**
 * Le filtre, en légende de carte : un symbole par domaine,
 * son compteur en mono. Filtre la carte et la liste ensemble.
 */
export function LegendeDomaines({
  filtre,
  onChange,
  locale,
}: {
  filtre: Domaine | null;
  onChange: (d: Domaine | null) => void;
  locale: Locale;
}) {
  const t = useTranslations("carte");
  const compte = (d: Domaine | null) => (d ? projets.filter((p) => p.domaines.includes(d)).length : projets.length);

  return (
    // Petit écran : toutes les options sont visibles d'emblée (retour à la ligne),
    // jamais cachées derrière un défilement horizontal que personne ne devine.
    <div className="verre flex flex-col gap-2.5 rounded-[var(--r-lg)] p-3 md:flex-row md:items-center md:gap-5 md:rounded-full md:py-1.5 md:pl-5 md:pr-1.5">
      <p className="coord shrink-0 px-1 uppercase text-ink-soft md:px-0">
        <span className="md:hidden">{t("filtreMobile")}</span>
        <span className="hidden md:inline">{t("legende")}</span>
      </p>
      <ul
        role="list"
        aria-label={t("filtre")}
        className="flex min-w-0 flex-1 flex-wrap gap-1.5"
      >
        {[null, ...DOMAINES].map((d) => {
          const actif = filtre === d;
          return (
            <li key={d ?? "tous"} className="shrink-0">
              <button
                type="button"
                aria-pressed={actif}
                onClick={() => onChange(d)}
                className={`group flex items-center gap-2 rounded-full border px-3 py-2 transition-colors duration-300 md:border-transparent md:px-3.5 ${actif ? "border-ink bg-ink text-paper" : "border-rule text-ink-soft hover:bg-ink/5 hover:text-ink"}`}
              >
                <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3 shrink-0">
                  {d ? (
                    <circle cx={6} cy={6} r={4} fill={domainesCouleurs[d]} />
                  ) : (
                    <>
                      <circle cx={6} cy={6} r={5} fill="none" stroke="currentColor" strokeWidth={1.2} />
                      <circle cx={6} cy={6} r={2} fill="currentColor" />
                    </>
                  )}
                </svg>
                <span
                  className="text-[0.72rem] uppercase tracking-[0.14em]"
                >
                  {d ? domaineLabel[d][locale] : t("tous")}
                </span>
                <span className={`coord ${actif ? "opacity-70" : "text-ink-soft"}`}>({pad(compte(d))})</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

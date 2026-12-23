import { useLocale, useTranslations } from "next-intl";
import { asLocale, profil } from "@/data/portfolio";
import { TOPO_PROFIL } from "@/data/topographie";
import { DUREE_TOTALE_MIN, DUREES, ETAPES } from "@/lib/visite";
import { RevealMask } from "./reveal-mask";

/* Le sentier de la visite : le même profil d'altitude que la barre de progression
   de l'en-tête, pour que le visiteur reconnaisse le chemin qu'il parcourt ensuite. */
const N = TOPO_PROFIL.points.length;
const MARGE = 14;
const altitude = (f: number) => {
  const i = Math.min(N - 1, Math.max(0, f * (N - 1)));
  const a = Math.floor(i);
  const b = Math.min(N - 1, a + 1);
  const v = TOPO_PROFIL.points[a] + (TOPO_PROFIL.points[b] - TOPO_PROFIL.points[a]) * (i - a);
  return 100 - MARGE - ((v - TOPO_PROFIL.min) / (TOPO_PROFIL.max - TOPO_PROFIL.min)) * (100 - 2 * MARGE);
};
const SENTIER = TOPO_PROFIL.points.map((_, i) => `${i ? "L" : "M"}${i} ${altitude(i / (N - 1)).toFixed(1)}`).join("");
const position = (i: number) => (i + 0.5) / ETAPES.length;

/**
 * Billet de visite, juste après l'accueil : en un coup d'œil, les sept étapes,
 * ce qu'on y voit et combien de temps cela prend. Chaque étape est un lien direct.
 */
export function PlanVisite() {
  const t = useTranslations("visite");
  const locale = asLocale(useLocale());
  const ville = profil.localisation[locale].split(",")[0];

  return (
    <section id="visite" aria-labelledby="visite-title" className="px-page scroll-mt-24 py-section">
      <header className="grid gap-y-5 md:grid-cols-12 md:items-end md:gap-x-8">
        <p className="label text-sage md:col-span-2 md:pb-[1.2vw]">{t("billet")}</p>
        <div className="md:col-span-10">
          <h2 id="visite-title" className="font-serif titre-display text-[clamp(2.25rem,5.5vw,6rem)] font-light leading-[0.95] tracking-[-0.015em]">
            <RevealMask as="span" className="block">
              {t("titre")}
            </RevealMask>
          </h2>
          <p className="mt-5 max-w-[56ch] text-lg leading-snug text-ink-soft">{t("intro")}</p>
        </div>
      </header>

      <div className="carte-papier mt-12 overflow-hidden rounded-[var(--r-xl)] border border-carte-trait/25 shadow-[inset_0_1px_0_var(--verre-reflet),var(--verre-ombre)] md:mt-16 lg:grid lg:grid-cols-[minmax(0,16rem)_1.5rem_minmax(0,1fr)]">
        {/* Souche du billet */}
        <div className="flex flex-col justify-between gap-6 p-6 md:p-8">
          <div>
            <p className="coord flex justify-between uppercase text-ink-soft">
              <span>{t("billet")}</span>
              <span>{t("numero")} 0001</span>
            </p>
            <p className="mt-4 font-serif text-3xl italic leading-tight">{profil.nom}</p>
          </div>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-3 lg:grid-cols-1">
            {[
              [t("depart"), `${ville} · ${profil.coordonnees}`],
              [t("arrivee"), t("etapes.contact.titre")],
              [t("dureeTotale"), t("duree", { minutes: DUREE_TOTALE_MIN })],
              [t("prix"), t("gratuit")],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="coord uppercase text-ink-soft">{k}</dt>
                <dd className="mt-0.5 text-sm text-ink">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Perforations */}
        <div aria-hidden="true" className="relative hidden lg:block">
          <div className="billet-perfore absolute inset-y-3 left-1/2 w-4 -translate-x-1/2" />
          <div className="absolute inset-y-0 left-1/2 border-l border-dashed border-carte-trait/30" />
        </div>
        <div aria-hidden="true" className="mx-6 border-t border-dashed border-carte-trait/30 lg:hidden" />

        {/* Les étapes sur le sentier */}
        <nav aria-label={t("guide")} className="flex flex-col justify-center p-6 md:p-8">
          {/* Grand écran : le sentier horizontal, une épingle par étape */}
          <div aria-hidden="true" className="relative hidden h-16 lg:block">
            <svg viewBox={`0 0 ${N - 1} 100`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
              <path
                d={SENTIER}
                fill="none"
                stroke="var(--carte-trait)"
                strokeOpacity={0.45}
                strokeWidth={1.2}
                strokeDasharray="5 5"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>

          <ol className="relative grid gap-y-1 lg:-mt-16 lg:grid-cols-7 lg:gap-x-3">
            {/* Petit écran : le sentier devient vertical */}
            <span aria-hidden="true" className="absolute bottom-6 left-[1.05rem] top-6 border-l border-dashed border-carte-trait/40 lg:hidden" />
            {ETAPES.map((id, i) => (
              <li key={id} className="relative">
                <a
                  href={`#${id}`}
                  className="etape-lien group flex gap-4 rounded-[var(--r-md)] p-2 outline-offset-2 transition-colors hover:bg-ink/[0.04] lg:block lg:p-1.5"
                >
                  <span
                    className="relative z-10 block shrink-0 lg:h-16"
                    style={{ ["--alt" as string]: `${altitude(position(i))}%` }}
                  >
                    <span className="epingle-etape coord flex size-8 items-center justify-center rounded-full border border-carte-trait/40 bg-paper text-ink lg:absolute lg:left-1/2 lg:top-[var(--alt)] lg:-translate-x-1/2 lg:-translate-y-1/2">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </span>
                  <span className="block min-w-0 lg:mt-3 lg:text-center">
                    <span className="block font-serif text-lg leading-tight group-hover:text-accent-ink lg:text-[1.05rem]">
                      {t(`etapes.${id}.titre`)}
                    </span>
                    <span className="mt-1 block text-sm leading-snug text-ink-soft">{t(`etapes.${id}.quoi`)}</span>
                    <span className="coord mt-1.5 block text-ink-soft">{DUREES[id] < 60 ? t("dureeSec", { secondes: DUREES[id] }) : t("duree", { minutes: Math.round(DUREES[id] / 60) })}</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}

"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { ViewTransition } from "react";
import { useState } from "react";
import { asLocale, domaineLabel, domainesCouleurs, pad, projets } from "@/data/portfolio";
import { Link, useRouter } from "@/i18n/navigation";
import { CarrouselCourbe } from "./carrousel-courbe";
import { EASE_SIGNATURE } from "./reveal-mask";

const vedettes = projets.filter((p) => p.vedette && p.visuels.length > 0);

/**
 * Les projets mis en avant, sur un cylindre : visuel réel au centre,
 * voisins cambrés de part et d'autre. Sous la scène, la fiche du projet
 * courant — problème et résultat, lisibles en quelques secondes.
 */
export function EtudesDeCas() {
  const t = useTranslations();
  const locale = asLocale(useLocale());
  const router = useRouter();
  const reduce = useReducedMotion();
  const [actif, setActif] = useState(0);
  const p = vedettes[actif];

  return (
    <div>
      <CarrouselCourbe
        cartes={vedettes.map((v) => ({
          id: v.id,
          visuel: v.visuels[0],
          titre: v.titre[locale],
          legende: `${v.contexte[locale]} · ${v.annee}`,
        }))}
        libelle={t("nav.cas")}
        libellePrecedent={t("cas.precedent")}
        libelleSuivant={t("cas.suivant")}
        indice={t("cas.indice")}
        onActif={setActif}
        onOuvrir={(i) => router.push(`/projets/${vedettes[i].id}`)}
      />

      <AnimatePresence mode="wait" initial={false}>
        <motion.article
          key={p.id}
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -10 }}
          transition={{ duration: 0.45, ease: EASE_SIGNATURE }}
          className="group relative mt-12 grid gap-y-8 border-t border-rule pt-8 md:mt-16 md:grid-cols-12 md:gap-x-10"
        >
          {/* Catégorie en capitales, comme le titre d'une planche */}
          <div className="md:col-span-5">
            <p className="label text-sage">
              N° {pad(p.numero)} — {p.annee}
            </p>
            <h3 className="mt-4 font-serif text-[clamp(2rem,3.6vw,3.75rem)] font-light leading-[1] tracking-[-0.03em]">
              <ViewTransition name={`titre-${p.id}`} share="morph" default="none">
                <Link
                  href={`/projets/${p.id}`}
                  transitionTypes={["nav-forward"]}
                  className="transition-colors duration-200 group-hover:text-accent focus-visible:text-accent"
                >
                  {p.titre[locale]}
                </Link>
              </ViewTransition>
            </h3>
            <p className="mt-5 font-sans text-[clamp(1.1rem,1.6vw,1.5rem)] font-semibold uppercase leading-tight tracking-[-0.01em]">
              {p.categorie[locale]}
            </p>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label={t("projet.domains")}>
              {p.domaines.map((d) => (
                <li key={d} className="coord inline-flex items-center gap-2 border border-rule px-2.5 py-1.5 uppercase">
                  <span aria-hidden="true" className="inline-block size-2" style={{ background: domainesCouleurs[d] }} />
                  {domaineLabel[d][locale]}
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <dl className="space-y-5">
              <div>
                <dt className="label text-ink-soft">{t("projet.problem")}</dt>
                <dd className="mt-1.5 max-w-[52ch]">{p.probleme[locale]}</dd>
              </div>
              <div>
                <dt className="label text-ink-soft">{t("projet.result")}</dt>
                <dd className="mt-1.5 max-w-[52ch]">{p.resultat[locale]}</dd>
              </div>
            </dl>
            <Link
              href={`/projets/${p.id}`}
              transitionTypes={["nav-forward"]}
              className="label draw-underline mt-8 inline-block pb-0.5 hover:text-accent-ink"
            >
              {t("cas.read")} →
            </Link>
          </div>
        </motion.article>
      </AnimatePresence>
    </div>
  );
}

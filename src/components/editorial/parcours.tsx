import { useLocale, useTranslations } from "next-intl";
import { asLocale, experiences, formations, pad } from "@/data/portfolio";
import { ListeFormations } from "./liste-formations";
import { TambourExperiences } from "./tambour-experiences";

export function Parcours() {
  const t = useTranslations("parcours");
  const locale = asLocale(useLocale());

  return (
    <div className="space-y-20 md:space-y-28">
      {/* Expérience */}
      <section aria-labelledby="parcours-experience">
        <h3 id="parcours-experience" className="label text-sage">
          {t("experience")} <sup className="tabular-nums">{pad(experiences.length)}</sup>
        </h3>
        <div className="mt-6">
          <TambourExperiences />
        </div>
      </section>

      {/* Formation */}
      <section aria-labelledby="parcours-formation">
        <h3 id="parcours-formation" className="label text-sage">
          {t("education")} <sup className="tabular-nums">{pad(formations.length)}</sup>
        </h3>
        <ListeFormations locale={locale} />
      </section>
    </div>
  );
}

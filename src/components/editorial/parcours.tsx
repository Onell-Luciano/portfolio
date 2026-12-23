import { useLocale, useTranslations } from "next-intl";
import { asLocale, experiences, formations, pad } from "@/data/portfolio";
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
        <ol className="mt-6">
          {formations.map((f) => (
            <li key={f.id} className="grid gap-y-1.5 border-t border-rule py-5 md:grid-cols-12 md:items-baseline md:gap-x-8">
              <p className="label text-ink-soft md:col-span-2">{f.periode[locale]}</p>
              <p className="font-serif text-[clamp(1.15rem,1.4vw,1.4rem)] leading-snug md:col-span-4">{f.titre[locale]}</p>
              <p className="text-sm text-ink-soft md:col-span-4">
                {f.institution[locale]}
                {f.certificat && (
                  <>
                    {" · "}
                    <a
                      href={encodeURI(f.certificat)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sage underline underline-offset-4 hover:text-ink"
                    >
                      {t("voirCertificat")}
                    </a>
                  </>
                )}
              </p>
              <p className="label text-sage md:col-span-2 md:text-right">{f.type[locale]}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

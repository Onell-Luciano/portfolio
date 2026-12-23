"use client";

import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState, type RefObject } from "react";
import { profil } from "@/data/portfolio";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { useMediaQuery } from "@/lib/use-fine-pointer";
import { ETAPES, type Etape } from "@/lib/visite";
import { ProfilAltitude } from "./profil-altitude";
import { EASE_SIGNATURE } from "./reveal-mask";
import { ThemeToggle } from "./theme-toggle";
import { Drapeau } from "./drapeau";

// Chaque langue dans sa propre langue : on la reconnaît même sans lire l'autre.
const NOMS_LANGUES: Record<string, string> = { en: "English", fr: "Français" };

// Les sections de l'accueil sont les étapes de la visite guidée (lib/visite.ts).
export const SECTIONS = ETAPES;
export type Section = Etape;
const AUCUNE_SECTION: readonly Section[] = []; // stable : pas de nouveau tableau à chaque rendu

/** Section la plus proche du milieu de l'écran (accueil uniquement). */
export function useSectionCourante(actif: boolean) {
  const [courante, setCourante] = useState<Section | null>(null);

  useEffect(() => {
    if (!actif) return;
    const cibles = SECTIONS.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setCourante(e.target.id as Section);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    cibles.forEach((el) => observer.observe(el));
    // Au-dessus de la première section (hero), pas de titre courant.
    const premier = cibles[0];
    const onScroll = () => {
      if (premier && premier.getBoundingClientRect().top > window.innerHeight * 0.5) setCourante(null);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [actif]);

  return courante;
}

/** Hauteur rendue d'un élément, suivie au redimensionnement. */
function useHauteur(ref: RefObject<HTMLElement | null>, defaut: number) {
  const [hauteur, setHauteur] = useState(defaut);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(([e]) => setHauteur(e.borderBoxSize[0]?.blockSize ?? e.contentRect.height));
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);
  return hauteur;
}

/**
 * En-tête discret : disparaît en descendant, revient en remontant.
 * Il porte un titre courant, comme en presse : la section en cours,
 * ou le nom de l'étude de cas (prop `entete`).
 */
export function Header({ entete }: { entete?: string }) {
  const t = useTranslations("nav");
  const tv = useTranslations("visite");
  const locale = useLocale();
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const accueil = pathname === "/";
  const courante = useSectionCourante(accueil);

  // Hauteur de la rangée principale : c'est elle qui se masque, pas le profil.
  const rangeeRef = useRef<HTMLDivElement>(null);
  const hauteurMasquee = useHauteur(rangeeRef, 68);
  const enteteRef = useRef<HTMLElement>(null);
  const hauteurEntete = useHauteur(enteteRef, 72);

  // Menu des sections sur petit écran (sous lg, la nav en ligne est masquée).
  const reduce = useReducedMotion();
  const menuId = `menu-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const boutonMenuRef = useRef<HTMLButtonElement>(null);
  const [menuOuvert, setMenuOuvert] = useState(false);
  const large = useMediaQuery("(min-width: 64rem)");
  const menuVisible = menuOuvert && !large;

  useEffect(() => {
    if (!menuVisible) return;
    const racine = document.documentElement;
    const overflow = racine.style.overflow;
    racine.style.overflow = "hidden"; // la page ne défile plus sous le menu
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenuOuvert(false);
      boutonMenuRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      racine.style.overflow = overflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuVisible]);

  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    setHidden(y > 160 && y > previous);
  });

  const titreCourant = entete ?? (courante ? `${String(SECTIONS.indexOf(courante) + 1).padStart(2, "0")} — ${t(courante)}` : null);

  return (
    <>
      <a
        href="#contenu"
        className="label fixed left-4 top-4 z-60 -translate-y-24 rounded-full bg-ink px-5 py-3 text-paper shadow-lg focus-visible:translate-y-0"
      >
        {t("skip")}
      </a>

      <motion.header
        ref={enteteRef}
        // Masqué, l'en-tête laisse dépasser son profil d'altitude : la progression reste visible.
        animate={{ y: hidden && !menuVisible ? -hauteurMasquee : 0 }}
        transition={{ duration: 0.5, ease: EASE_SIGNATURE }}
        onFocusCapture={() => setHidden(false)}
        className="fixed inset-x-0 top-0 z-50 bg-paper/65 backdrop-blur-2xl backdrop-saturate-150"
      >
        <div ref={rangeeRef} className="px-page flex items-center justify-between gap-6 py-3.5">
          <p className="flex min-w-0 items-center gap-4">
            <Link href="/" className="bouton-icone size-10 font-serif text-lg italic tracking-tight" aria-label={`${profil.nom} — ${t("home")}`}>
              {profil.initiales}
            </Link>
            {titreCourant && (
              // Deux niveaux : .reveal-css impose display:block, la visibilité se règle sur le parent.
              <span className={`hidden min-w-0 sm:block lg:hidden ${entete ? "xl:block" : ""}`}>
                <span key={titreCourant} className="label reveal-css truncate text-ink-soft">
                  {titreCourant}
                </span>
              </span>
            )}
          </p>

          <nav aria-label={t("sections")} className="hidden lg:block">
            <ul className="label verre flex gap-1 rounded-full p-1">
              {SECTIONS.map((id) => (
                <li key={id}>
                  <Link
                    href={{ pathname: "/", hash: id }}
                    aria-current={courante === id ? "location" : undefined}
                    className={`block rounded-full px-3.5 py-2 transition-colors duration-300 ${
                      courante === id
                        ? "bg-ink text-paper"
                        : id === "contact"
                          ? "bouton-accent"
                          : "hover:bg-ink/5 hover:text-accent-ink"
                    }`}
                  >
                    {t(id)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="label flex shrink-0 items-center gap-2.5">
            <a href={profil.cv} download={profil.cvNomFichier} className="bouton-verre hidden px-4 py-2 sm:inline-flex">
              {t("cv")}
            </a>
            <span role="group" aria-label={t("language")} className="verre flex gap-0.5 rounded-full p-1">
              {routing.locales.map((l) => (
                <span key={l} className="flex">
                  <Link
                    href={pathname}
                    locale={l}
                    lang={l}
                    // Pas de préchargement : inutile ici, et sur une page 404 la requête boucle en redirections.
                    prefetch={false}
                    aria-current={l === locale ? "true" : undefined}
                    aria-label={NOMS_LANGUES[l]}
                    title={NOMS_LANGUES[l]}
                    className={`group/langue relative flex items-center gap-1.5 rounded-full px-2.5 py-1.5 transition-colors after:absolute after:inset-x-0 after:-inset-y-1.5 after:content-[''] pointer-coarse:px-3 duration-300 ${l === locale ? "bg-ink text-paper" : "text-ink-soft hover:text-ink"}`}
                  >
                    <Drapeau
                      langue={l}
                      className={`transition-opacity duration-300 ${l === locale ? "" : "opacity-60 group-hover/langue:opacity-100"}`}
                    />
                    {l.toUpperCase()}
                  </Link>
                </span>
              ))}
            </span>
            <ThemeToggle />
            <button
              ref={boutonMenuRef}
              type="button"
              onClick={() => setMenuOuvert((o) => !o)}
              aria-expanded={menuVisible}
              aria-controls={menuId}
              aria-label={menuVisible ? t("menuFermer") : t("menu")}
              className="bouton-icone size-10 text-ink lg:hidden"
            >
              {/* Trois barres, qui se croisent en ✕ à l'ouverture */}
              <span aria-hidden="true" className="relative block h-3.5 w-5">
                {[
                  menuVisible ? "rotate-45" : "-translate-y-[6px]",
                  menuVisible ? "opacity-0" : "",
                  menuVisible ? "-rotate-45" : "translate-y-[6px]",
                ].map((etat, i) => (
                  <span
                    key={i}
                    className={`absolute inset-x-0 top-1/2 -mt-[0.7px] h-[1.4px] bg-current transition duration-300 ease-signature ${etat}`}
                  />
                ))}
              </span>
            </button>
          </div>
        </div>
        <ProfilAltitude sections={accueil ? SECTIONS : AUCUNE_SECTION} />
      </motion.header>

      {/* Hors de l'en-tête : son flou d'arrière-plan piégerait le positionnement fixe. */}
      <AnimatePresence>
        {menuVisible && (
          <motion.nav
            id={menuId}
            aria-label={t("sections")}
            initial={{ opacity: 0, y: reduce ? 0 : -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : -12 }}
            transition={{ duration: reduce ? 0 : 0.35, ease: EASE_SIGNATURE }}
            className="px-page fixed inset-0 z-40 overflow-y-auto bg-paper pb-10 lg:hidden"
            style={{ paddingTop: hauteurEntete }}
          >
            <ul className="mt-4 space-y-2">
              {SECTIONS.map((id, i) => (
                <li key={id} className="verre rounded-[var(--r-lg)]">
                  <Link
                    href={{ pathname: "/", hash: id }}
                    onClick={() => setMenuOuvert(false)}
                    aria-current={courante === id ? "location" : undefined}
                    className={`flex items-baseline gap-5 px-5 py-4 transition-colors hover:text-accent-ink ${
                      courante === id ? "text-accent-ink" : ""
                    }`}
                  >
                    <span className="coord text-ink-soft">{String(i + 1).padStart(2, "0")}</span>
                    <span className="min-w-0">
                      <span className="block font-serif text-3xl leading-tight tracking-tight">{tv(`etapes.${id}.titre`)}</span>
                      <span className="mt-1 block text-sm text-ink-soft">{tv(`etapes.${id}.quoi`)}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}

"use client";

import { animate, useMotionValue, useMotionValueEvent, useReducedMotion, type AnimationPlaybackControls } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import type { Visuel } from "@/data/portfolio";
import { pad } from "@/data/portfolio";

export interface CarteCourbe {
  id: string;
  visuel: Visuel;
  titre: string;
  legende: string;
}

const BANDES = 12; // tranches verticales par carte : c'est ce découpage qui courbe l'image
const RESSORT = { type: "spring", stiffness: 170, damping: 26, mass: 0.9 } as const;

/** Décalage circulaire dans [-n/2, n/2[ */
const boucle = (x: number, n: number) => ((((x + n / 2) % n) + n) % n) - n / 2;

function geometrie(L: number, H: number) {
  const mobile = L < 768;
  let largeur = mobile ? L * 0.74 : Math.min(L * 0.4, 640);
  let hauteur = largeur / 1.75;
  const hMax = H / (mobile ? 1.7 : 1.85);
  if (hauteur > hMax) {
    hauteur = hMax;
    largeur = hauteur * 1.75;
  }
  const rayon = mobile ? L * 0.92 : L * 0.62;
  const angle = largeur / rayon; // ouverture d'une carte (rad)
  const pas = angle + (mobile ? 0.08 : 0.055);
  return { largeur, hauteur, rayon, angle, pas, perspective: rayon * 1.2, max: mobile ? 1.12 : 1.18 };
}

/**
 * Carrousel cylindrique : la caméra est au centre d'un cylindre,
 * les cartes tapissent sa paroi. Chaque carte est découpée en tranches
 * posées sur l'arc : la carte centrale est presque plane, les voisines
 * se cambrent et grandissent vers les bords.
 * Glisser, molette horizontale, flèches du clavier ou boutons.
 */
export function CarrouselCourbe({
  cartes,
  libelle,
  libellePrecedent,
  libelleSuivant,
  indice,
  onActif,
  onOuvrir,
}: {
  cartes: CarteCourbe[];
  libelle: string;
  libellePrecedent: string;
  libelleSuivant: string;
  indice: string;
  onActif: (i: number) => void;
  onOuvrir: (i: number) => void;
}) {
  const n = cartes.length;
  const reduce = useReducedMotion();
  const pos = useMotionValue(0);
  const scene = useRef<HTMLDivElement>(null);
  const bandes = useRef<(HTMLDivElement | null)[]>([]);
  const ombres = useRef<(HTMLDivElement | null)[]>([]);
  const anim = useRef<AnimationPlaybackControls | null>(null);
  const [taille, setTaille] = useState<{ l: number; h: number } | null>(null);
  const [actif, setActif] = useState(0);
  const actifRef = useRef(0);

  useLayoutEffect(() => {
    const el = scene.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setTaille({ l: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const g = useMemo(() => (taille ? geometrie(taille.l, taille.h) : null), [taille]);

  // Pose chaque tranche sur le cylindre (hors React : 70 transformations par image)
  const dessiner = useCallback(
    (p: number) => {
      if (!g) return;
      const dPhi = g.angle / BANDES;
      for (let i = 0; i < n; i++) {
        const decalage = boucle(i - p, n);
        for (let k = 0; k < BANDES; k++) {
          const el = bandes.current[i * BANDES + k];
          const ombre = ombres.current[i * BANDES + k];
          if (!el) continue;
          const phi = decalage * g.pas + (k + 0.5 - BANDES / 2) * dPhi;
          const a = Math.abs(phi);
          if (a > g.max) {
            el.style.visibility = "hidden";
            continue;
          }
          el.style.visibility = "visible";
          el.style.transform = `rotateY(${(-phi).toFixed(4)}rad) translateZ(${(-g.rayon).toFixed(1)}px)`;
          el.style.opacity = String(Math.min(1, (g.max - a) / 0.16));
          if (ombre) ombre.style.opacity = String(Math.min(0.5, (a / g.max) ** 1.6 * 0.6));
        }
      }
    },
    [g, n],
  );

  useEffect(() => dessiner(pos.get()), [dessiner, pos]);
  useMotionValueEvent(pos, "change", (p) => {
    dessiner(p);
    const i = ((Math.round(p) % n) + n) % n;
    if (i !== actifRef.current) {
      actifRef.current = i;
      setActif(i);
      onActif(i);
    }
  });

  const vers = (cible: number) => {
    anim.current?.stop();
    anim.current = animate(pos, cible, reduce ? { duration: 0 } : RESSORT);
  };
  const allerA = (i: number) => {
    const p = pos.get();
    vers(Math.round(p + boucle(i - p, n)));
  };

  // Glisser
  const glisse = useRef<{ x: number; p: number; carte: number | null; bouge: boolean } | null>(null);
  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (!g || (e.pointerType === "mouse" && e.button !== 0)) return;
    anim.current?.stop();
    const carte = (e.target as HTMLElement).closest<HTMLElement>("[data-carte]")?.dataset.carte;
    glisse.current = { x: e.clientX, p: pos.get(), carte: carte ? Number(carte) : null, bouge: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const s = glisse.current;
    if (!s || !g) return;
    const dx = e.clientX - s.x;
    if (Math.abs(dx) > 6) s.bouge = true;
    if (s.bouge) pos.set(s.p - dx / (g.pas * g.rayon));
  };
  const onUp = () => {
    const s = glisse.current;
    glisse.current = null;
    if (!s) return;
    if (!s.bouge) {
      if (s.carte === null) return;
      if (s.carte === actifRef.current) onOuvrir(s.carte);
      else allerA(s.carte);
      return;
    }
    const elan = Math.max(-2, Math.min(2, pos.getVelocity() * 0.22));
    vers(Math.round(pos.get() + elan));
  };

  // Molette horizontale (trackpad) — le défilement vertical de la page n'est jamais capturé
  useEffect(() => {
    const el = scene.current;
    if (!el || !g) return;
    let minuterie: number | undefined;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      anim.current?.stop();
      pos.set(pos.get() + e.deltaX / (g.pas * g.rayon));
      window.clearTimeout(minuterie);
      minuterie = window.setTimeout(() => vers(Math.round(pos.get())), 140);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
      window.clearTimeout(minuterie);
    };
  });

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") allerA(actifRef.current + 1);
    else if (e.key === "ArrowLeft") allerA(actifRef.current - 1);
    else if (e.key === "Enter") onOuvrir(actifRef.current);
    else return;
    e.preventDefault();
  };

  const courante = cartes[actif];

  return (
    <div role="region" aria-roledescription="carousel" aria-label={libelle}>
      <div
        ref={scene}
        tabIndex={0}
        onKeyDown={onKey}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        className="relative h-[min(84vw,26rem)] cursor-grab touch-pan-y select-none overflow-hidden outline-offset-8 active:cursor-grabbing md:h-[min(38vw,34rem)]"
        style={g ? { perspective: `${g.perspective}px` } : undefined}
      >
        {g && (
          <div className="scene-3d absolute left-1/2 top-[46%] size-0" style={{ transform: `translateZ(${g.rayon}px)` }}>
            {cartes.map((c, i) =>
              Array.from({ length: BANDES }, (_, k) => {
                const lb = g.largeur / BANDES;
                return (
                  <div
                    key={`${c.id}-${k}`}
                    ref={(el) => {
                      bandes.current[i * BANDES + k] = el;
                    }}
                    data-carte={i}
                    aria-hidden="true"
                    className="face-3d absolute overflow-hidden bg-carte-fond"
                    style={{
                      width: lb + 0.9,
                      height: g.hauteur,
                      left: -lb / 2,
                      top: -g.hauteur / 2,
                      visibility: "hidden",
                    }}
                  >
                    <Image
                      src={c.visuel.src}
                      alt=""
                      width={c.visuel.largeur}
                      height={c.visuel.hauteur}
                      sizes="(min-width: 768px) 42vw, 76vw"
                      draggable={false}
                      className="pointer-events-none absolute top-0 max-w-none object-cover object-top"
                      style={{ width: g.largeur, height: g.hauteur, left: -k * lb }}
                    />
                    <div
                      ref={(el) => {
                        ombres.current[i * BANDES + k] = el;
                      }}
                      className="absolute inset-0 bg-[#0a0a0b]"
                      style={{ opacity: 0 }}
                    />
                  </div>
                );
              }),
            )}
          </div>
        )}

        {/* Légende sous la carte centrale, comme une planche */}
        {g && courante && (
          <div
            className="pointer-events-none absolute left-1/2 -translate-x-1/2 text-center"
            style={{ top: `calc(46% + ${g.hauteur / 2 + 18}px)`, width: g.largeur }}
          >
            <p className="truncate font-serif text-[1.05rem] italic leading-tight">{courante.titre}</p>
            <p className="coord mt-1 truncate uppercase text-ink-soft">{courante.legende}</p>
            <p className="coord mt-1 text-ink-soft">
              {pad(actif + 1)} / {pad(n)}
            </p>
          </div>
        )}
      </div>

      <p className="sr-only" aria-live="polite">
        {courante && `${pad(actif + 1)} / ${pad(n)} — ${courante.titre}`}
      </p>

      <div className="mt-4 flex items-center justify-between gap-4">
        <p className="coord uppercase text-ink-soft">{indice}</p>
        <div className="flex gap-2">
          <Fleche label={libellePrecedent} onClick={() => allerA(actifRef.current - 1)}>
            ←
          </Fleche>
          <Fleche label={libelleSuivant} onClick={() => allerA(actifRef.current + 1)}>
            →
          </Fleche>
        </div>
      </div>
    </div>
  );
}

export function Fleche({ label, onClick, children }: { label: string; onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid size-11 place-items-center border border-rule font-serif text-lg transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-paper"
    >
      <span aria-hidden="true">{children}</span>
    </button>
  );
}

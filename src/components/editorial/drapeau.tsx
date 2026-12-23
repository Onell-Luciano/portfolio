import { useId } from "react";

/**
 * Drapeaux du sélecteur de langue, en SVG : les émojis drapeaux ne s'affichent
 * pas sous Windows (on y voit « FR » en lettres). Rendu rond, comme une pastille.
 */
export function Drapeau({ langue, className = "" }: { langue: string; className?: string }) {
  const id = useId();
  const classes = `inline-block size-4 shrink-0 overflow-hidden rounded-full shadow-[0_0_0_0.5px_rgba(0,0,0,0.25)] ${className}`;

  if (langue === "fr") {
    return (
      <svg aria-hidden="true" viewBox="0 0 3 2" preserveAspectRatio="xMidYMid slice" className={classes}>
        <rect width="1" height="2" fill="#002654" />
        <rect x="1" width="1" height="2" fill="#fff" />
        <rect x="2" width="1" height="2" fill="#CE1126" />
      </svg>
    );
  }

  // Anglais : Union Jack
  return (
    <svg aria-hidden="true" viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" className={classes}>
      <clipPath id={id}>
        <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
      </clipPath>
      <rect width="60" height="30" fill="#012169" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
      <path d="M0,0 L60,30 M60,0 L0,30" clipPath={`url(#${id})`} stroke="#C8102E" strokeWidth="4" />
      <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
      <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  );
}

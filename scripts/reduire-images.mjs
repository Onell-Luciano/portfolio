// Réduit les visuels publiés (public/projets, public/image) pour limiter la copie :
// largeur max LARGEUR_MAX px, filigrane incrusté, PNG en palette compressée.
// Les originaux pleine résolution sont gardés dans images-originales/ (ignoré par git)
// et servent de source à chaque relance : le script est rejouable sans dégradation cumulée.
// Il met aussi à jour largeur/hauteur dans src/data/portfolio.ts.
import { existsSync, mkdirSync, copyFileSync, readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import sharp from "sharp";

const LARGEUR_MAX = 1100;
const RACINE = new URL("..", import.meta.url).pathname;
const PUBLIC = join(RACINE, "public");
const ORIGINAUX = join(RACINE, "images-originales");
const DOSSIERS = ["projets", "image"];
// Filigrane incrusté dans les pixels (un calque CSS se retire depuis l'inspecteur).
// Le portrait (public/image) n'en reçoit pas.
const FILIGRANE = "© O’Nell Luciano Rasamiarison";
const SITE = "onell-luciano.vercel.app";
const avecFiligrane = (rel) => rel.startsWith("projets");

const echapper = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Texte répété en diagonale, très discret, plus une mention lisible en bas à droite.
// Blanc + contour sombre : visible sur fonds clairs comme foncés.
function svgFiligrane(l, h) {
  const taille = Math.max(12, Math.round(l / 55));
  const pasX = taille * 34;
  const pasY = taille * 8;
  const lignes = [];
  for (let y = -h; y < h * 2; y += pasY) {
    for (let x = -l; x < l * 2; x += pasX) {
      const decalage = (Math.round(y / pasY) % 2) * (pasX / 2);
      lignes.push(`<text x="${x + decalage}" y="${y}">${echapper(FILIGRANE)} · ${SITE}</text>`);
    }
  }
  const coin = Math.max(11, Math.round(l / 85));
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${l}" height="${h}">
  <g transform="rotate(-24 ${l / 2} ${h / 2})" font-family="DejaVu Sans, sans-serif" font-size="${taille}"
     fill="#ffffff" fill-opacity="0.16" stroke="#000000" stroke-opacity="0.10" stroke-width="${taille / 18}">
    ${lignes.join("\n    ")}
  </g>
  <text x="${l - coin}" y="${h - coin}" text-anchor="end" font-family="DejaVu Sans, sans-serif" font-size="${coin}"
     fill="#ffffff" fill-opacity="0.75" stroke="#000000" stroke-opacity="0.45" stroke-width="${coin / 10}"
     paint-order="stroke">${echapper(FILIGRANE)} — ${SITE}</text>
</svg>`);
}

function lister(dossier) {
  return readdirSync(dossier).flatMap((nom) => {
    const chemin = join(dossier, nom);
    if (statSync(chemin).isDirectory()) return lister(chemin);
    return /\.(png|jpe?g)$/i.test(nom) ? [chemin] : [];
  });
}

const dimensions = new Map();

for (const d of DOSSIERS) {
  for (const fichier of lister(join(PUBLIC, d))) {
    const rel = relative(PUBLIC, fichier);
    const original = join(ORIGINAUX, rel);
    if (!existsSync(original)) {
      mkdirSync(dirname(original), { recursive: true });
      copyFileSync(fichier, original);
    }
    const avant = statSync(fichier).size;
    const reduit = await sharp(original)
      .resize({ width: LARGEUR_MAX, withoutEnlargement: true })
      .png()
      .toBuffer({ resolveWithObject: true });
    let image = sharp(reduit.data);
    if (avecFiligrane(rel)) {
      image = image.composite([{ input: svgFiligrane(reduit.info.width, reduit.info.height), top: 0, left: 0 }]);
    }
    const { data, info } = await image
      .png({ palette: true, quality: 70, compressionLevel: 9, effort: 10 })
      .toBuffer({ resolveWithObject: true });
    writeFileSync(fichier, data);
    dimensions.set("/" + rel.split("\\").join("/"), { largeur: info.width, hauteur: info.height });
    console.log(`${rel}: ${info.width}×${info.height}, ${Math.round(avant / 1024)} → ${Math.round(data.length / 1024)} Ko`);
  }
}

// Met à jour largeur/hauteur des visuels déclarés dans portfolio.ts
const cheminData = join(RACINE, "src/data/portfolio.ts");
let source = readFileSync(cheminData, "utf8");
source = source.replace(
  /(src: "([^"]+)",[\s\S]*?largeur: )\d+(,\s*hauteur: )\d+/g,
  (tout, debut, src, milieu) => {
    const dim = dimensions.get(src);
    return dim ? `${debut}${dim.largeur}${milieu}${dim.hauteur}` : tout;
  },
);
writeFileSync(cheminData, source);

const portrait = dimensions.get("/image/profile/jqcDP.png");
if (portrait) console.log(`Portrait : ${portrait.largeur}×${portrait.hauteur} (à reporter dans portrait-profil.tsx)`);

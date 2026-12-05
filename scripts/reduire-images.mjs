// Réduit les visuels publiés (public/projets, public/image) pour limiter la copie :
// largeur max LARGEUR_MAX px, PNG en palette compressée.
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
    const { data, info } = await sharp(original)
      .resize({ width: LARGEUR_MAX, withoutEnlargement: true })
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

#!/usr/bin/env bash
#
# Fabrique les visuels catalogue à partir des créations publicitaires.
#
# POURQUOI CE SCRIPT EXISTE
# -------------------------
# Les fichiers de `public/images/` ne sont pas des photos produit : ce sont des
# visuels Facebook. Ils portent des titres incrustés, des hashtags, le numéro
# de téléphone, et surtout des prix qui ne sont PAS ceux du site — « 100 Frs »
# sur un sachet vendu 900 F le chapelet, « 50 Frs » sur un paquet à 2 000 F.
#
# On en extrait donc une région carrée qui ne contient que le produit et son
# fond. Carrée, parce que les cartes affichent en `aspect-square` : une image
# non carrée serait recadrée une seconde fois par le navigateur, hors de tout
# contrôle, et pourrait couper le produit.
#
# Le détourage complet (produit sur fond crème) a été essayé et écarté : les
# bords crénelés des sachets laissent des fragments, et le sachet Sup Bachi est
# du même bleu que son fond — le seuil qui nettoie le fond mange le produit.
#
# CE SCRIPT EST UNE SOLUTION D'ATTENTE.
# Le jour où il existe de vraies photos produit (packshot sur fond uni, ombre
# douce), on supprime `scripts/` et `public/images/packshots/`, et on pointe
# `src/data/products.ts` sur les nouveaux fichiers.
#
# Chaque recadrage ci-dessous a été vérifié à l'œil : aucune ne laisse
# apparaître de texte, de hashtag ni de prix incrusté.
#
# Usage : ./scripts/build-packshots.sh   (depuis la racine du projet)

set -euo pipefail

SRC="public/images"
OUT="public/images/packshots"

command -v magick >/dev/null || { echo "ImageMagick (magick) est requis." >&2; exit 1; }
[ -d "$SRC" ] || { echo "Lancer le script depuis la racine du projet." >&2; exit 1; }

mkdir -p "$OUT"

# nom | fichier source | géométrie de recadrage | côté de sortie
#
# La sortie est plus petite que 1080 quand la source l'impose : le visuel du
# thé n'offre que 300 px sans badge « Nouveau », on ne l'agrandit donc pas
# au-delà de ce que la netteté supporte.
SHOTS=(
  "sup-bachi-chapelet|bachi1.jpeg|680x680+20+210|1000"
  "sup-bachi-paquet|bachi5.jpeg|520x520+290+470|1000"
  "sup-cereale|cereale1.jpeg|640x640+105+245|1000"
  "sup-the-carton|the1.jpeg|300x300+765+608|760"
  "sup-couscous-paquet|couscous3.jpeg|720x720+285+235|1000"
  # Visuel du héros : seul recadrage en portrait, il n'alimente aucune carte.
  "hero-sup-bachi|bachi1.jpeg|530x680+170+210|0"
)

for shot in "${SHOTS[@]}"; do
  IFS='|' read -r name source geometry side <<< "$shot"

  # `side` à 0 : on garde les proportions du recadrage (cas du héros).
  if [ "$side" = "0" ]; then
    resize=(-resize "760x")
  else
    resize=(-resize "${side}x${side}")
  fi

  # Un léger renforcement compense l'agrandissement des petits recadrages.
  magick "$SRC/$source" -crop "$geometry" +repage "${resize[@]}" \
    -unsharp 0x0.75+0.55+0.008 -quality 88 "$OUT/$name.jpeg"

  magick "$OUT/$name.jpeg" -quality 82 "$OUT/$name.webp"

  printf '  %-22s %s → %s\n' "$name" "$source" "$(magick identify -format '%wx%h' "$OUT/$name.jpeg")"
done

echo "Terminé : $(ls "$OUT" | wc -l | tr -d ' ') fichiers dans $OUT"

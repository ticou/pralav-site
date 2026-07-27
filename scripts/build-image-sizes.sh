#!/usr/bin/env bash
#
# Génère les variantes de largeur des images du catalogue.
#
# POURQUOI
# --------
# Les visuels sont servis en 1080 px de large à tout le monde, y compris à un
# téléphone qui les affiche sur 180 px. Sur une connexion mobile à Abidjan,
# c'est le premier poste d'économie du site.
#
# Les images vivent dans `public/`, donc elles échappent au pipeline d'Astro
# (qui n'optimise que ce qui est importé depuis `src/`). On produit donc les
# variantes ici, et les gabarits les déclarent en `srcset`.
#
# Sorties :
#   — `<nom>-400.webp` et `<nom>-800.webp` à côté de l'original ;
#   — `src/data/image-sizes.json`, qui recense pour chaque image ses
#     dimensions réelles et les variantes effectivement produites.
#
# Le manifeste n'est pas un luxe : toutes les sources ne font pas 1080 px de
# large, et un `srcset` qui pointe vers un fichier absent est une image cassée.
# Les gabarits lisent donc le manifeste plutôt que de deviner.
#
# Usage : ./scripts/build-image-sizes.sh   (depuis la racine du projet)

set -euo pipefail

DIR="public/images"
MANIFEST="src/data/image-sizes.json"
WIDTHS=(400 800)

command -v magick >/dev/null || { echo "ImageMagick (magick) est requis." >&2; exit 1; }
[ -d "$DIR" ] || { echo "Lancer le script depuis la racine du projet." >&2; exit 1; }

made=0
skipped=0
entries=""

while IFS= read -r source; do
  name="$(basename "$source" .webp)"

  # Ne pas repasser sur les variantes déjà produites.
  case "$name" in
    *-400|*-800) continue ;;
  esac

  read -r width height <<< "$(magick identify -format '%w %h' "$source")"
  variants=""

  for target in "${WIDTHS[@]}"; do
    out="$(dirname "$source")/${name}-${target}.webp"

    if [ "$width" -le "$target" ]; then
      skipped=$((skipped + 1))
      continue
    fi

    magick "$source" -resize "${target}x" -quality 80 "$out"
    made=$((made + 1))
    variants="${variants:+$variants,}$target"
  done

  # Chemin public, tel qu'il apparaît dans les gabarits.
  key="/${source#public/}"
  entries="${entries:+$entries,}
  \"$key\": { \"width\": $width, \"height\": $height, \"variants\": [$variants] }"
done < <(find "$DIR" -name '*.webp' | sort)

printf '{%s\n}\n' "$entries" > "$MANIFEST"

echo "Variantes créées : $made — ignorées (source trop petite) : $skipped"
echo "Manifeste : $MANIFEST"

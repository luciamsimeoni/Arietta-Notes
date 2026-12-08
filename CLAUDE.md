@AGENTS.md

# Arietta Confetteria · Notes — Règles éditoriales

## Ponctuation
- **Aucun tiret cadratin (—)** sur l'ensemble du site : titres, textes éditoriaux, descriptions documentaires, métadonnées, éléments d'interface.
- Dans les textes : reformuler naturellement ou utiliser une virgule.
- Dans les métadonnées : utiliser le point médian (·) si un séparateur est nécessaire.
- **Exception stricte** : ne jamais modifier la ponctuation des titres historiques originaux, citations ou transcriptions d'archives.

## Typographie et mise en page
- Paragraphes des essais et descriptions documentaires : **justifiés sur desktop** (`text-align: justify; hyphens: auto`), `lang="fr"` déjà présent sur `<html>`.
- Sur mobile (`max-width: 640px`) : alignement à gauche, pas de césure (`text-align: left; hyphens: none`).
- Classes CSS à utiliser : `.prose-essai` (essais), `.prose-archive` (descriptions documentaires archives).

## Archives
- Afficher une **vignette** à gauche des notices dans les listes quand `imagePrincipale` est disponible.
- Proportions originales conservées : `object-fit: contain`, **sans recadrage ni border-radius**.
- Afficher le champ `nature` (carte postale, brevet d'invention, photographie, étiquette commerciale…) dans les métadonnées des listes et fiches.
- Contraste des métadonnées secondaires renforcé : utiliser `#6a5a4e` plutôt que `#b0a496`.

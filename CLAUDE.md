@AGENTS.md

# Arietta Confetteria · Notes — Règles éditoriales

## Ponctuation
- **Aucun tiret cadratin (—)** sur l'ensemble du site : titres, textes éditoriaux, descriptions documentaires, métadonnées, éléments d'interface.
- Dans les textes : reformuler naturellement ou utiliser une virgule.
- Dans les métadonnées : utiliser le point médian (·) si un séparateur est nécessaire.
- **Exception stricte** : ne jamais modifier la ponctuation des titres historiques originaux, citations ou transcriptions d'archives.

## Typographie et mise en page
- Paragraphes des essais et descriptions documentaires : **justifiés** (`text-align: justify`) sur desktop et mobile.
- **Aucune césure automatique sur l'ensemble du site** : `hyphens: none; -webkit-hyphens: none` appliqué globalement via `* {}` dans `globals.css`. Ne jamais réactiver `hyphens: auto` localement, ni dans les classes `.prose-*`, ni en inline style, ni dans aucun composant.
- Classes CSS à utiliser : `.prose-essai` (essais), `.prose-archive` (descriptions documentaires archives).

## Archives
- Afficher une **vignette** à gauche des notices dans les listes quand `imagePrincipale` est disponible.
- Proportions originales conservées : `object-fit: contain`, **sans recadrage ni border-radius**.
- Afficher le champ `nature` (carte postale, brevet d'invention, photographie, étiquette commerciale…) dans les métadonnées des listes et fiches.
- Contraste des métadonnées secondaires renforcé : utiliser `#6a5a4e` plutôt que `#b0a496`.

## Recherche dans les Archives
- Champ de recherche discret (loupe SVG + bordure basse seulement) dans `ArchivesGrid`, sous le texte introductif.
- Recherche client-side dans `ArchivesGrid.tsx` : normalisation des accents (`normalize("NFD")`), insensible à la casse, termes multiples (ET logique), combinée aux filtres par catégorie.
- Champs indexés : titre, nature, date, auteur, catégorie, institution, crédits, description (corps du markdown), mots-clés.
- Les documents `brouillon: true` ne sont jamais passés au composant client (filtrés côté serveur dans `getAllArchives`).
- Message discret si aucun résultat ; bouton × pour effacer.
- `getAllArchives()` retourne désormais `Archive[]` (avec `description`) au lieu de `ArchiveMeta[]`.

## Vignette des dossiers
- Champ `imagePrincipale` dans le frontmatter des dossiers (`.md`) : chemin vers une reproduction publique.
- Affiché dans la liste Dossiers avec le même style que les documents (72×52px, `object-fit: contain`, fond `#ede7df`).
- Choisir manuellement l'image dans le fichier dossier ; pas de duplication de fichier.
- Exemple : `fruits-confits-apt.md` utilise `/archives/fruits-confits-apt/989.0013.115.jpg`.

# Site de NOE — noelang.app

Site de l'application NOE, éditée par GBH (SAS, RCS Paris 934 041 229). Pages statiques en anglais (accueil, marché américain), français (/fr/), espagnol (/es/) et allemand (/de/, textes dans `de.json`), sans cookie ni dépendance externe, publiées par GitHub Pages sur noelang.app.

- Textes et sections : `build.mjs`, puis `node build.mjs` (régénère les pages). Styles et animations : `style.css`.
- Aide et confidentialité : reprises de l'app (`app-legal.json`). Après un changement dans l'app : `node scripts/sync-app.mjs ../italiano-passo-passo && node build.mjs`.
- Pages par langue (/learn-spanish/, /learn-french/, /learn-italian/, /learn-german/, /learn-hebrew/) : programme et dialogue repris de l'app (`courses-en.json`), avec `node scripts/sync-courses.mjs ../italiano-passo-passo && node build.mjs`.
- App Store, prix et essai de 7 jours : en tête de `build.mjs` (`APPLE_ID`, `PRICE`).
- Guides en anglais (/guides/) : textes dans `guides.mjs` et `guides-es-fr.mjs` (espagnol et français), dialogues dans `guides-lessons.json` (repris par `sync-courses.mjs`). Après une modification, mettre `updated: "AAAA-MM-JJ"` sur le guide. `.github/workflows/indexnow.yml` signale les pages à Bing après chaque mise en ligne.
- Cockpit du propriétaire (/cockpit/, connexion obligatoire, aucune donnée dans la page) : code dans le dépôt de l'app, dossier `cockpit/`. Après un changement du cockpit ou du programme : `node ../italiano-passo-passo/cockpit/build.mjs cockpit`.
- Domaine et contact : `site.json` (`domain` → fichier `CNAME` et adresse `contact@<domaine>`).

Adresses à donner à Apple et Google : site https://noelang.app/, assistance https://noelang.app/aide.html, confidentialité https://noelang.app/confidentialite.html.

# Verset School : notes pour Claude

Appli web gratuite (PWA) pour mémoriser 301 versets courts (Louis Segond 1910).
Site en ligne : https://verset-school-app.github.io/Verset-school/ (GitHub Pages, branche `main`).
Le propriétaire travaille depuis un téléphone Android : réponds en français, tutoie-le, reste bref.

## Fichiers
- `index.html` : l'appli complète, **générée** (ne pas la modifier à la main).
- `sources/` : le code à modifier (`app.js`, `style.css`, `data.js`, `data2.js`, `refs.js`, `context.js`, `prayer.js`, `pbible.js`, `live.js`) et `build.py`.
- `sw.js` : cache hors connexion. **Augmente le numéro `verset-school-vN` à chaque changement de `index.html`.**
- `manifest.json`, `confidentialite.html` (éditeur : Witness Factory, witnessfactory.brand@gmail.com), icônes, captures.
- `tests/` : tests Playwright.

## Construire
`build.py` lit les fichiers de `sources/` et écrit `../out/index.html` : crée un dossier `out` à côté de `sources/`, puis copie le résultat à la racine sous le nom `index.html`.

## Tester avant chaque mise en ligne
Les tests ont un chemin vers `index.html` écrit en dur au début (variable `URL`) : adapte-le.
`crawl2.py` parcourt tous les écrans et les 301 versets ; `feat_test`, `badge_test`, `games3_nob`, `splash2`, `ctx_test`, `pb_test`, `live_test` et `duel_modes_test` (duels, avec un faux PeerJS `live_mock.js`) couvrent le reste. Aucun ne doit afficher d'erreur.

## Règles de contenu
- Textes bibliques : uniquement la Segond 1910, vérifiés sur la source publique UBS (github.com/BibleCorps/FRA-B-LSG1910-PD-UBS). Jamais de mémoire.
- Les promesses sont toujours présentées avec leur condition et leur contexte (pas de « formule magique »).
- Les notes de contexte sont relues par le pasteur du propriétaire avant une diffusion large.

## Mise en ligne
Commit puis push sur `main` quand le propriétaire dit « mets en ligne ». GitHub Pages publie en 1 à 2 minutes.

## Voix (ElevenLabs)
- Voix choisie par le propriétaire : « Etienne - Rich and Velvety », voice_id `28g18gLBPM5HBXcFXSdL`, modèle `eleven_multilingual_v2`.
- Plan : un MP3 pré-généré par verset (texte + référence, ex. « Psaume 23, verset 1 »), rangé dans `audio/`, lu par `listen()` ; la voix du téléphone (speechSynthesis) reste en secours si le fichier manque.
- Ne jamais mettre de clé API ElevenLabs dans l'appli.
- Nécessite une session où le réseau autorise elevenlabs.io et storage.googleapis.com.

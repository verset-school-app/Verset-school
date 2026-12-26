# Verset School : notes pour Claude

Appli web gratuite (PWA) pour mémoriser 301 versets courts (Louis Segond 1910).
Site en ligne : https://verset-school-app.github.io/Verset-school/ (GitHub Pages, branche `main`).
Le propriétaire travaille depuis un téléphone Android : réponds en français, tutoie-le, reste bref.

## Fichiers
- `index.html` : l'appli complète, **générée** (ne pas la modifier à la main).
- `sources/` : le code à modifier (`app.js`, `style.css`, `data.js`, `data2.js`, `refs.js`, `context.js`, `prayer.js`, `pbible.js`, `live.js`, `online.js`) et `build.py`.
- `sw.js` : cache hors connexion. **Augmente le numéro `verset-school-vN` à chaque changement de `index.html`.**
- `manifest.json`, icônes, captures.
- `fonts/` : polices Nunito et Literata (woff2, latin) hébergées sur le site, avec leurs licences OFL ; leur CSS est dans `sources/fonts.css`, insérée par `build.py`. Test : `tests/fonts_test.js`.
- Pages légales `confidentialite.html`, `conditions.html`, `mentions.html`, `credits.html` (FR/EN/ES) : **générées** par `sources/legal.py` (lancé par `build.py`) ; à modifier là. Éditeur : Witness Factory, witnessfactory.brand@gmail.com. Test : `tests/legal_test.js`.
- `tests/` : tests Playwright.

## Construire
`build.py` lit les fichiers de `sources/` et écrit `../out/index.html` : crée un dossier `out` à côté de `sources/`, puis copie le résultat à la racine sous le nom `index.html`.
Il lance aussi `build_lang.py`, qui écrit `lang/en.js` et `lang/es.js` (chargés seulement hors français) à partir de `sources/i18n/` : `content.en.json` / `content.es.json` (texte français → traduction), `games.json` (jeux de mots par langue), et des Bibles `bible/en` (King James) et `bible/es` (Reina-Valera 1909) pour les citations et la correspondance des numéros de versets (Psaumes, Jonas, Michée).
Les menus et boutons sont traduits dans `sources/lang.json`. Un texte français modifié ou ajouté dans les données doit aussi l'être dans `content.en.json` et `content.es.json`, sinon il reste en français.

## Tester avant chaque mise en ligne
Les tests ont un chemin vers `index.html` écrit en dur au début (variable `URL`) : adapte-le.
`i18n_test.py` vérifie l'anglais et l'espagnol (contenus, numéros de versets, jeux) ; il trouve `index.html` tout seul, `PW_CHROME` donne un Chromium déjà installé et `VS_URL` un serveur local (pour la lecture dans l'ordre de la Bible).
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

## Musique de prière
- `audio/louange.mp3` : instrumental original (ElevenLabs Music, 60 s, sans voix), joué en boucle avec fondu pendant le temps de prière. S'il manque, l'appli joue une nappe synthétisée.
- Création : `eleven_music_v2_5` avec `duration_seconds` et `instrumental` fixés (sans eux, la création a échoué pour « fonds insuffisants »).

## En ligne : amis, messages, classement de groupe, défis (`sources/online.js`)
- Serveur : Firebase (connexion anonyme + Firestore), appelé par son API web, sans bibliothèque. La configuration web (projet Firebase `verset-school`, plan gratuit Spark, base `eur3`) est dans `const FB={apiKey,projectId}` en haut de `online.js` ; vide, ces écrans affichent « Bientôt disponible ».
- La configuration web Firebase n'est pas secrète : la sécurité vient de `firestore.rules`, à coller dans la console Firebase (Firestore › Règles).
- Défi Couronne : on défie quelqu'un placé au-dessus ; victoire = échange des places ; défaite ou égalité = rien ne bouge, 24 h d'attente contre ce joueur ; les deux sont protégés 24 h ; un seul défi Couronne à la fois ; le responsable (créateur du classement) peut le désactiver.
- Défi Points : 3 par jour ; gagnant +20, +5 par place de retard (60 max), perdant +5, égalité +10 chacun ; le classement Points ajoute les points gagnés dans l'appli depuis l'arrivée dans le groupe.
- Duel en direct entre amis, sans lien : l'invitation (`type:"live"`, code PeerJS) arrive dans la boîte de l'ami ; l'appli la cherche toutes les 6 s (requête `runQuery`, appli visible et hors partie) et affiche « Rejoindre / Pas maintenant ». Le jeu lui-même passe toujours par PeerJS (`live.js`). Invitation valable 2 min.
- 48 h pour répondre, sinon forfait (résolu par le premier membre qui ouvre le classement).
- Compte e-mail (`accountCard()` dans Réglages) : relie le compte anonyme par `accounts:update`, sauvegarde dans `users/{uid}/private/backup`. Caché si le fournisseur E-mail/Mot de passe est coupé dans Firebase. Test : `tests/account_test.js`.
- Amis : demande d'ami (`oAddFriend` envoie `inbox/freq-<mon uid>` chez l'autre ; `oFriendLink` crée les deux liens à l'acceptation, autorisé par les règles seulement si la demande existe).
- Pseudo (`oPseudoCard()` dans Mes amis) : `/pseudos/{pseudo}` = `{uid}`, lu un par un, jamais listé. Caché tant que les règles v2 ne sont pas publiées. Test : `tests/pseudo_test.js`.
- `tests/rules_test.js` : tricheries refusées par firestore.rules (mêmes émulateurs). Les règles ne sont en ligne qu'une fois collées par le propriétaire dans la console.
- Test : `tests/online_test.js` (trois joueurs, contre les émulateurs Firebase `auth` et `firestore` du projet `demo-vs`, avec `firestore.rules`). Sur 127.0.0.1, l'appli utilise les émulateurs si `localStorage["vs-fb-test"]` les indique.

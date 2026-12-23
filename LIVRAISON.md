# Livraison : journal des améliorations autonomes (23 → 25 décembre 2026)

Branche `claude/livraison`, partie de la v32 (duel en direct sans lien). Rien n'est mis en ligne sans « mets en ligne ».
Accès GitHub refusé (403) depuis le 22/12 : les commits restent dans la session tant que GitHub n'est pas rebranché.

## À faire (par priorité)
- [x] Duel en direct : si l'inviteur annule, l'ami ne doit plus voir « Rejoindre » (sinon il attend 20 s pour rien)
- [x] Duel en direct : « Réessayer » après un échec garde l'ami invité
- [x] Démarrage : mesurer le temps d'ouverture et alléger ce qui bloque
- [x] Anglais / espagnol : chercher les textes restés en français écran par écran
- [x] Tablette et grand écran : mise en page centrée et lisible
- [x] Accessibilité : libellés, focus visible, contrastes des pastilles
- [x] Groupe : éviter qu'un nouveau groupe tombe sur le code d'un groupe en ligne existant
- [x] Finitions : messages d'erreur réseau homogènes, états vides

- [x] Finitions : vérifier le mode nuit sur les nouveaux écrans (amis, défis, invitations)
- [x] Messages : masquer les invitations expirées

- [ ] Contraste : pastilles colorées sur fond clair (vert menthe), boutons blancs sur bleu ciel, liens roses en mode sombre (audit axe)

## Journal
- 23/12, tour 1 (v33) : annulation d'une invitation en direct transmise à l'ami (sa fenêtre se ferme, message « a annulé ») ; « Réessayer en direct » garde l'ami invité. Tous les tests passent.
- 23/12, tour 2 (v34) : page plus large que l'écran corrigée (le fond animé débordait : le téléphone dézoomait à ~88 %) ; jeux Manne, Colombe et Étoiles agrandis et nets sur tablette, barre des scores alignée ; résultat des Étoiles affiché directement ; code de groupe unique en ligne à la création ; phrases neutres (« ton ami ») au lieu de « il ». Ouverture mesurée : premier affichage < 1 s sur téléphone lent simulé. Libellés des boutons vérifiés sur tous les écrans. Tous les tests passent. Mis en ligne.
- 23/12, tour 3 (v35) : contour de focus visible au clavier (contour foncé + halo doré) ; chiffres des pastilles plus lisibles en mode clair ; accueil après la séance : « Demain : Jean 3:16 t'attend » ; recherche des textes restés en français dans les écrans EN/ES (aucun trouvé) ; test au hasard de ~1000 touchers dans les 3 langues (aucun plantage). Tous les tests passent. Mis en ligne.
- 23/12, tour 4 (v36) : écran Duel entre amis → accès direct « Défier un de tes amis directement » ; jeux dessinés atténués en mode sombre et nuit ; invitations en direct de plus d'1 h masquées dans les messages ; prénom saisi directement à l'activation des amis ; écrans amis, groupe, duels et invitation vérifiés en mode sombre et nuit. Tous les tests passent. Mis en ligne.
- 23/12, tour 5 (v37) : Étoiles se met en pause quand on quitte l'appli ; erreurs réseau identiques partout (« Connexion impossible. Vérifie internet et réessaie. ») ; hors connexion l'erreur s'affiche tout de suite et une requête bloquée s'arrête après 15 s ; liens de référence et logo faciles à toucher (44 px) ; liste d'amis vide → bouton « Partager mon lien ». Tous les tests passent. Mis en ligne.
- 23/12, tour 6 (v38) : Anagrammes se met en pause quand on quitte l'appli ; avertissement si la mémoire du téléphone est pleine (progrès non enregistrés) ; jeux dessinés (manne, colombe) entièrement visibles sur téléphone à l'horizontale ; iPad à l'horizontale vérifié. Tous les tests passent. Mis en ligne.
- 23/12, tour 7 (v39) : recherche de versets refaite — références tapées librement (« jean 3 16 », « Jean3:16 »), noms des livres dans la langue choisie (« juan 3 16 », « salmo 23 »), plusieurs mots dans n'importe quel ordre ; compteur « N versets trouvés » mis à jour (accord correct en FR/EN/ES) ; la recherche est gardée au retour d'un verset ; Entrée ferme le clavier. Tous les tests passent. Mis en ligne.
- 23/12, tour 8 (v40) : bouton retour du téléphone logique — ferme d'abord la fenêtre ouverte (invitation = « Pas maintenant », badge, fenêtre Plus, demande de quitter), puis revient à l'écran précédent (verset → liste, duel → jeux…) au lieu de toujours renvoyer à l'accueil ; touche Échap ferme les fenêtres (tablette avec clavier). Tous les tests passent. Mis en ligne.
- 23/12, tour 9 (v41) : audit d'accessibilité automatique (axe-core, clair et sombre) ; filtre actif « Tous » illisible en mode sombre corrigé ; libellé de l'onglet actif plus contrasté (clair et sombre) ; barres de progression et points de niveau annoncés correctement aux lecteurs d'écran. Tous les tests passent. Mis en ligne.
- 23/12, tour 10 (v42) : nouveau réglage « Taille du texte » (Normale, Grande, Très grande) dans Progrès › Réglages › Apparence, vérifié sans débordement sur petit téléphone (320 px) ; cartes de l'accueil qui débordaient avec un grand texte corrigées ; barre du bas lisible en grande taille ; bleu plus foncé en mode clair (texte blanc sur boutons bleus lisible) ; message « Hors connexion » / « Connexion retrouvée ». Tous les tests passent. Mis en ligne.
- 23/12, tour 11 (v43) : restauration du code de sauvegarde plus sûre — confirmation avant de remplacer une progression existante, code accepté même entouré d'autre texte ou avec des guillemets transformés par une messagerie, message d'erreur plus clair, thème et taille du texte appliqués tout de suite ; mots hébreux/grecs, liens et « Comprendre en profondeur » éclaircis en mode sombre (contrastes 51 → 37 problèmes). Tous les tests passent. Mis en ligne.
- 23/12, tour 12 (v44) : données sauvegardées anciennes ou abîmées remises d'aplomb au chargement et à la restauration (avant : l'accueil plantait si un champ était vide ou si un parcours n'existait plus) — testé avec 6 états cassés ; bleu plus foncé aussi pour les couleurs fixes (thème Paix, parcours « Vaincre la peur », mots hébreux, prière « Chercher Dieu », pastille du thème Colombe). Tous les tests passent. Mis en ligne.
- 23/12, tour 13 (v45) : coller tout le message de partage (ou le lien) dans « Code de ton ami » fonctionne — avant, le champ gardait les 6 premières lettres (« AJOUTE ») et répondait « Aucun ami avec ce code » ; clavier du téléphone adapté : pas de correction automatique dans les jeux à trous, rébus et anagrammes, majuscules automatiques pour les codes, majuscule aux prénoms, touche Entrée « Rechercher / Suivant / OK » ; test au hasard en mode Junior + très grand texte + mode nuit dans les 3 langues (aucun plantage). Tous les tests passent. Mis en ligne.
- 23/12, tour 14 (v46) : codes de groupe et de duel en direct retrouvés dans un message ou un lien collé (avant, le champ coupait à 4 caractères) ; lien de duel par lien collé dans le champ « code » ouvre directement le duel ; lien de duel, groupe ou ami ouvert pendant que l'appli est déjà ouverte maintenant pris en compte ; codes reconnus aussi en espagnol (« código »). Tous les tests passent. Mis en ligne.

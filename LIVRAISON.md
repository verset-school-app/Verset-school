# Livraison : journal des améliorations autonomes (23 → 25 décembre 2026)

Branche `claude/livraison`, partie de la v32 (duel en direct sans lien). Rien n'est mis en ligne sans « mets en ligne ».
Accès GitHub refusé (403) depuis le 22/12 : les commits restent dans la session tant que GitHub n'est pas rebranché.

## À faire (par priorité)
- [x] Duel en direct : si l'inviteur annule, l'ami ne doit plus voir « Rejoindre » (sinon il attend 20 s pour rien)
- [x] Duel en direct : « Réessayer » après un échec garde l'ami invité
- [x] Démarrage : mesurer le temps d'ouverture et alléger ce qui bloque
- [ ] Anglais / espagnol : chercher les textes restés en français écran par écran
- [x] Tablette et grand écran : mise en page centrée et lisible
- [x] Accessibilité (libellés vérifiés) ; reste : contrastes, des boutons icônes, focus visible
- [x] Groupe : éviter qu'un nouveau groupe tombe sur le code d'un groupe en ligne existant
- [ ] Finitions : messages d'erreur réseau homogènes, états vides

## Journal
- 23/12, tour 1 (v33) : annulation d'une invitation en direct transmise à l'ami (sa fenêtre se ferme, message « a annulé ») ; « Réessayer en direct » garde l'ami invité. Tous les tests passent.
- 23/12, tour 2 (v34) : page plus large que l'écran corrigée (le fond animé débordait : le téléphone dézoomait à ~88 %) ; jeux Manne, Colombe et Étoiles agrandis et nets sur tablette, barre des scores alignée ; résultat des Étoiles affiché directement ; code de groupe unique en ligne à la création ; phrases neutres (« ton ami ») au lieu de « il ». Ouverture mesurée : premier affichage < 1 s sur téléphone lent simulé. Libellés des boutons vérifiés sur tous les écrans. Tous les tests passent. Mis en ligne.

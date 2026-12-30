# Patte au Plancher

Le jeu : https://angelovds.me/patte-au-plancher/

Jeu de course 3D arcade : 30 circuits, 11 coupes, loopings, drift, objets, 20 pouvoirs, 28 véhicules, 20 pilotes. Seul ou en ligne à 6, au doigt, au clavier ou à la manette.

| | Téléphone | Clavier | Manette (PS5) |
|---|---|---|---|
| Tourner | flèches à l'écran | ← → | stick ou croix |
| Déraper, figure en l'air | Drift | ↓ | R1 |
| Lancer l'objet | case objet | Espace | L1 |
| Pause | Pause | Échap | Options |

## En ligne

Jusqu'à 6 joueurs, avec un code ou en partie rapide ; des robots complètent la grille.
Les joueurs sont reliés directement entre eux (WebRTC, avec PeerJS pour les présenter) : pas de compte ni de base de données. Le premier du salon le tient, et le suivant prend la relève s'il part.

Les comptes passent par Firebase (Authentication). La sauvegarde du compte demande en plus une Realtime Database, à créer dans la console Firebase.
Les règles de sécurité sont dans `database.rules.json`, à coller dans la console Firebase : Realtime Database, onglet Règles.

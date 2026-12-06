# FFBB Tracker Card - Journal des modifications

Toutes les modifications notables du projet sont documentées dans ce fichier.
Le format suit [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/).

## [1.2.1] — 2026-12-06

# 🏀🏀🏀🏀🏀🏀🏀🏀🏀🏀

### ✨ Améliorations
- **Configuration YAML allégée** : l'éditeur visuel n'enregistre désormais que les options que vous avez modifiées, pour une configuration plus courte et plus lisible.

### 🛠️ Maintenance
- **Qualité & sécurité** : vérifications automatiques renforcées, analyse de sécurité et documentation mise à jour avec un bouton *Ouvrir dans HACS* en un clic.

# 🏀🏀🏀🏀🏀🏀🏀🏀🏀🏀

## [1.2.0] — 2026-12-02

# 🏀🏀🏀🏀🏀🏀🏀🏀🏀🏀

### ✨ Nouveautés
- **Refonte de l'éditeur visuel de configuration** : organisation moderne en 3 onglets compacts (*Général*, *Apparence & Logos*, *Classement & Liens*) avec navigation clavier et sans défilement interminable.
- **Bandeau d'aperçu d'équipe en direct & réparation en 1 clic** : affiche le logo du club, le nom officiel/personnalisé, la compétition, la poule, le classement actuel et la couleur d'accentuation en direct, ainsi qu'un bouton de correction en un clic lorsqu'un capteur a été renommé.
- **Sélecteur de couleur visuel** : pastille color picker interactive et palette rapide de couleurs de clubs à côté du champ HEX lorsque `accent_color: custom` est choisi.
- **Masquage intelligent & interactions regroupées** : masque automatiquement les champs inactifs (`title` / `icon` si le titre est coupé, options de la carte match en mode `standings` seul) et regroupe `logo_click_action` juste à côté de `disable_external_links`.

### 🐛 Corrections
- **Barre de défilement horizontale dans la popup classement détaillé** : `.modal-body` gère désormais les deux axes de défilement pour que la barre horizontale reste toujours visible en bas de la popup au lieu d'être masquée tout en bas du tableau.

# 🏀🏀🏀🏀🏀🏀🏀🏀🏀🏀

## [1.1.0] — 2026-12-02

# 🏀🏀🏀🏀🏀🏀🏀🏀🏀🏀

### ✨ Nouveautés
- **Désactiver les liens externes (`disable_external_links`)** : nouvel interrupteur dans l'éditeur visuel (et option YAML, `false` par défaut) permettant de désactiver tous les liens externes (Google Maps, Google Agenda et pages officielles FFBB) afin d'éviter l'ouverture d'onglets externes. Son activation bascule automatiquement `logo_click_action` sur `none` (« Aucune action ») — et re-sélectionner `team_url` désactive automatiquement `disable_external_links` — tout en conservant les modales internes (classement, calendrier, forme), le carrousel et la fiche `more-info`.

# 🏀🏀🏀🏀🏀🏀🏀🏀🏀🏀

## [1.0.0] — 2026-12-02

# 🏀🏀🏀🏀🏀🏀🏀🏀🏀🏀

### ✨ Nouveautés
- Première version stable.

# 🏀🏀🏀🏀🏀🏀🏀🏀🏀🏀

# FFBB Tracker Card - Journal des modifications

Toutes les modifications notables du projet sont documentées dans ce fichier.
Le format suit [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/).

## [1.4.1] — 2026-12-09

# 🏀🏀🏀🏀🏀🏀🏀🏀🏀🏀

### 🐛 Corrections
- **Navigation pendant un match en direct** : les chevrons `<` / `>` ne sont plus masqués quand un match est en cours, et toucher une ligne du calendrier de la saison change bien de match au lieu d'être ignoré.
- **« En direct » suit le match affiché** : le badge *En direct*, le titre « Match en direct » et le liseré de statut live ne s'affichent que sur le match réellement en cours. En consultant un autre match pendant le direct, celui-ci garde son affichage normal (score, date, résultat) ; en revenant sur le match en cours, l'affichage *En direct* réapparaît.
- **Match en direct comme point de départ** : le match en direct est celui décrit par le capteur du prochain match, ou le dernier match de la saison s'il n'en reste plus à jouer ; `<` mène alors au match précédent et `>` est grisé quand rien ne suit.

# 🏀🏀🏀🏀🏀🏀🏀🏀🏀🏀

## [1.4.0] — 2026-12-09

# 🏀🏀🏀🏀🏀🏀🏀🏀🏀🏀

### ✨ Nouveautés
- **Mini-carte Match mobile (`match_card_layout`)** : 2 formats compacts à hauteur fixe (`64 px` / `1 ligne HA`) pensés pour mobile et le suivi multi-équipes :
  - **Face à face (`compact_symmetric`)** : logos côte à côte (`48 px`), noms sur 3 lignes, date/heure/score + pilule de statut centrés et chevrons `<` `>`.
  - **Empilée (`compact_aligned`)** : liseré de statut, logos par ligne (`24 px`), scores/horaire alignés + pilule de statut et chevrons `<` `>`.
- **Barre d'infos optionnelle (`compact_info_bar`)** : barre inférieure de `30 px` activable sur tous les formats compacts affichant classement, badges de forme récente et salle cliquable.

### ✨ Améliorations
- **Éditeur visuel** : sélecteur de format compact (`Compacte — Face à face` / `Compacte — Empilée`), interrupteur barre d'infos et texte d'aide du nom personnalisé clarifié pour renvoyer vers l'intégration.
- **Logos en filigrane** : opacité relevée de `8 %` à `12 %` sur la carte Match principale.

### 🔄 Modifications
- **Forme récente en badges (pour tous)** : la forme récente s'affiche désormais sous forme de petits badges carrés sur la carte complète et les cartes compactes, à la place de la séquence texte `V-V-D-V-N`. Badges neutres à lettres blanches par défaut, ou colorés (vert/rouge) avec `colored_form`. La série en cours (ex. `2V`) s'affiche à droite des badges, après un séparateur `•`, dans une petite étiquette grise. Ce changement s'applique même si vous n'aviez jamais activé `colored_form`.
- **Version minimale Home Assistant** : relevée à `2026.7.0` dans `hacs.json`.

# 🏀🏀🏀🏀🏀🏀🏀🏀🏀🏀

## [1.3.0] — 2026-12-07

# 🏀🏀🏀🏀🏀🏀🏀🏀🏀🏀

### ✨ Nouveautés
- **Carte « Datas »** : nouvelle carte affichant 3 jauges circulaires (% de victoires, points marqués et encaissés avec moyennes/match), le bilan domicile/extérieur et la différence de points. Titre, icône, ligne de détails et coloration sémantique des jauges personnalisables.
- **Sélection libre des 3 cartes** : activez librement **Match**, **Datas** et **Classement** grâce à 3 interrupteurs indépendants.
- **Forme récente colorée (optionnelle)** : colore les victoires en vert et les défaites en rouge sur la carte Match (désactivé par défaut, réglable dans *Apparence & Logos*).
- **Jauges colorées (optionnelles, `colored_stats`)** : sur la carte Datas, le % de victoires passe au vert au-dessus de 50 % et au rouge en dessous, et les points encaissés utilisent un gris neutre (désactivé par défaut, également dans *Apparence & Logos*).

### ✨ Améliorations
- **Éditeur visuel plus compact** : interrupteurs resserrés sur tous les onglets et mini-logo du club dans l'en-tête *Équipe FFBB*.
- **Onglet renommé** : *Classement & Liens* devient *Cartes & Liens*, car il regroupe désormais le choix des cartes et leurs options.

### ⚠️ Déprécié
- **`display_mode`** : l'ancienne option à 2 cartes (`match`, `standings`, `both`) est dépréciée et sera retirée prochainement. Elle reste convertie automatiquement tant qu'aucune des options `show_match_card`, `show_stats_card` ou `show_standings_card` n'est définie ; l'éditeur visuel ne l'enregistre plus. Pensez à passer aux trois options `show_*_card`.

### 🙏 Remerciements
- Merci à [@developpeurbox](https://github.com/developpeurbox) pour l'issue [#1](https://github.com/Adrien40/ha-ffbb-tracker-card/issues/1) et ses suggestions d'améliorations !

# 🏀🏀🏀🏀🏀🏀🏀🏀🏀🏀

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

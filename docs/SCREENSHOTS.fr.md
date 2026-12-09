[![Français](https://img.shields.io/badge/Langue-Fran%C3%A7ais-blue)](#) [![English](https://img.shields.io/badge/Language-English-red)](SCREENSHOTS.md)

# 📸 Captures d'écran

Un aperçu visuel de **FFBB Tracker Card v1.4.0** généré avec de vraies équipes FFBB (**Basket Landes SASP** en Wonderligue, **Paris Basketball** et **Élan Béarnais Pau-Lacq-Orthez** en U18 Élite). Retour au [README principal](../README.fr.md).

---

## 1. Les 3 cartes ensemble (`show_*_card`)

Activez librement la **carte Match**, la **carte Datas** (statistiques d'équipe) et la **carte Classement** — affichées ici avec **Match** + **Datas** empilées à gauche et la **carte Classement** autonome à droite.

<p align="center">
  <img src="screenshots/fr/01-all-cards.png" alt="FFBB Tracker Card — carte Match, carte Datas et carte Classement côte à côte">
</p>

---

## 2. Les états d'un match (Prochain, En direct, Dernier)

* **Prochain match** (à gauche) — date et horaire, journée interactive, badges de classement podium, forme récente colorée (`colored_form: true`) et salle avec guidage GPS.
* **Match en direct** (au centre) — badge **EN DIRECT** pulsant et heure du coup d'envoi lorsqu'une rencontre est en cours.
* **Dernier match** (à droite) — score final (votre score en gras et couleur d'accent), badge **VICTOIRE / DÉFAITE**, série en cours et lieu.

<p align="center">
  <img src="screenshots/fr/02-match-states.png" alt="États Prochain match, Match en direct et Dernier match">
</p>

---

## 3. Carte « Datas » (statistiques d'équipe)

3 jauges circulaires dynamiques (**% de victoires** avec bilan V-D, **points marqués** et **points encaissés** avec moyennes/match), accompagnées du bilan **Dom. / Ext.** et de la **Différence** :

* **À gauche — Par défaut (`colored_stats: false`)** : les 3 jauges utilisent la couleur d'accentuation, avec le chiffre des points encaissés en couleur texte principale pour garder la distinction.
* **Au centre et à droite — Couleurs sémantiques (`colored_stats: true`)** : le % passe au vert au-dessus de 50 % (80 % pour Paris Basketball) et au rouge en dessous de 50 % (30 % pour l'Élan Béarnais), tandis que les points encaissés passent en gris neutre.

<p align="center">
  <img src="screenshots/fr/03-datas-card.png" alt="Carte Datas par défaut vs colored_stats vert et rouge">
</p>

---

## 4. Modales interactives

* **Calendrier de la saison** (à gauche, clic sur la journée) — tous les matchs de la poule avec pastilles `DOM` / `EXT`, dates, scores et mini-logos (`show_calendar_logos: true`).
* **Classement détaillé en popup** (au centre, clic sur un badge de rang) — présenté ici avec `standings_popup_detailed: true` et les logos d'équipes (`show_standings_logos: true`).
* **Détail de la forme récente** (à droite, clic sur la forme) — les 5 derniers matchs sous forme de tuiles **Victoire / Défaite / Nul**, avec la série en cours.

<p align="center">
  <img src="screenshots/fr/04-modals.png" alt="Popups calendrier de la saison, classement détaillé et détail de la forme récente">
</p>

---

## 5. Personnalisation & thème clair

* **À gauche** — couleur de club bleue (`#1e88e5`), `logo_size: extra_large`, `rank_badge_style: solid`, `colored_form: true`.
* **Au centre** — couleur de club verte (`#2e7d32`), badges neutres (`rank_badge_style: none`) et filigrane désactivé (`show_watermark: false`).
* **À droite** — **thème clair Home Assistant** avec `rank_badge_style: solid` (badge Or `1er`) et `colored_form: true`.

<p align="center">
  <img src="screenshots/fr/05-customization.png" alt="Couleurs personnalisées, logos très grands, badges pleins ou neutres et thème clair Home Assistant">
</p>

---

## 6. Éditeur visuel en 3 onglets

Éditeur complet sans YAML obligatoire (*Général*, *Apparence & Logos*, *Cartes & Liens*) avec bandeau d'aperçu en direct, sélecteur de couleur visuel, pastilles rapides et interrupteurs compacts.

<p align="center">
  <img src="screenshots/fr/06-visual-editor.png" alt="Éditeur visuel de configuration en 3 onglets">
</p>

---

## 7. Mini-cartes Match mobiles (`match_card_layout`)

2 formats compacts à hauteur fixe (`64 px` / `1 ligne HA`) pensés pour mobile et le suivi multi-équipes empilé, avec barre d'infos optionnelle de `30 px` (`compact_info_bar: true`) :

* **Compacte — Face à face (`compact_symmetric`)** — logos côte à côte (`48 px`), noms sur 3 lignes, date/heure/score + pilule de statut centrés et chevrons `<` `>`.
* **Compacte — Empilée (`compact_aligned`)** — liseré de statut, équipes empilées (`24 px`), scores/horaire alignés, pilule de statut et chevrons `<` `>`.

Les quatre cartes de la capture, de gauche à droite et de haut en bas :

* **Haut gauche** — *Face à face*, **prochain match** (`default_match_view: next`) avec la barre d'infos : classement, forme récente, salle et classement de l'adversaire. Les badges de forme sont colorés (`colored_form: true`).
* **Bas gauche** — *Empilée*, `default_match_view: last` avec la barre d'infos, la forme colorée et un badge de classement métallique plein (`rank_badge_style: solid`). Avec `last`, la carte bascule sur le prochain match à partir de la veille du coup d'envoi, d'où le badge **Jour de match** visible ici.
* **Haut droite** — *Face à face*, **dernier match** sans barre d'infos (`compact_info_bar: false`, valeur par défaut) : uniquement le match, le score final et le badge **VICTOIRE**.
* **Bas droite** — *Empilée*, **dernier match** (score final et badge **DÉFAITE**) avec barre d'infos, sur le **thème clair de Home Assistant**. La forme récente utilise les **badges neutres** par défaut (lettres sombres sur fond clair ici, blanches sur fond sombre en thème sombre) ; activez `colored_form: true` pour obtenir des victoires vertes et des défaites rouges, comme sur les deux cartes de gauche.

La barre d'infos (classement, forme, salle) suit `show_rank`, `show_form` et `show_venue` : une barre sans rien à afficher est masquée. Dans l'éditeur visuel, choisissez le format sous *Format de la carte Match* dans l'onglet *Général* et activez *Afficher la barre d'infos*.

<p align="center">
  <img src="screenshots/fr/07-compact-cards.png" alt="Mini-cartes Match mobiles : Face à face et Empilée">
</p>

---

## 8. Aperçu animé

Le GIF animé en haut du [README principal](../README.fr.md) est une visite guidée des interactions de la carte, enregistrée en boucle avec de vraies données FFBB :

1. **Dernier match** — forme récente par défaut (non colorée), puis survol d'un logo d'équipe.
2. **Prochain match** — le chevron `>` bascule vers le match à venir ; le survol de l'heure du coup d'envoi affiche l'info-bulle Google Agenda, celui de la salle l'info-bulle Google Maps.
3. **Calendrier de la saison** — un clic sur l'en-tête de journée ouvre le calendrier complet de la poule ; il défile, ouvre une journée passée et enchaîne les journées avec `<` / `>`.
4. **Classement** — un clic sur la pastille de classement ouvre le classement de la poule, défile, puis se ferme.
5. **Forme récente** — un clic sur la forme ouvre les 5 derniers matchs avec la série active, puis se ferme ; le chevron `<` ramène à la première vue pour une boucle sans à-coup.

Le GIF est généré avec les réglages par défaut (format complet, badges de forme neutres). Les formats compacts sont présentés dans les captures statiques ci-dessus.

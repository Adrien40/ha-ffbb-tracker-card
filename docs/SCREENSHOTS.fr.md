[![Français](https://img.shields.io/badge/Langue-Fran%C3%A7ais-blue)](#) [![English](https://img.shields.io/badge/Language-English-red)](SCREENSHOTS.md)

# 📸 Captures d'écran

Un aperçu visuel de **FFBB Tracker Card v1.3.0** généré avec de vraies équipes FFBB (**Basket Landes SASP** en Wonderligue, **Paris Basketball** et **Élan Béarnais Pau-Lacq-Orthez** en U18 Élite). Retour au [README principal](../README.fr.md).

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

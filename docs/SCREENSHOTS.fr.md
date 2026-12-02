[![Français](https://img.shields.io/badge/Langue-Fran%C3%A7ais-blue)](#) [![English](https://img.shields.io/badge/Language-English-red)](SCREENSHOTS.md)

# 📸 Captures d'écran

Un aperçu rapide du rendu de la carte selon différentes configurations. Retour au [README principal](../README.fr.md).

## Exemples actuels

<p align="center">
  <img src="screenshots/gallery-overview.png" alt="FFBB Tracker Card -- cartes dernier match, match joué et prochain match, classement, calendrier de la saison et détail de la forme">
</p>

De gauche à droite, de haut en bas :

* **Dernier match** (en haut à gauche) -- une fois le match joué, la carte affiche le score final, le badge rouge « Défaite » (ou vert « Victoire »), les logos d'équipes, le badge de classement de chaque équipe, la forme récente et le lieu de la rencontre. Ici, elle est placée au-dessus de la carte classement (`display_mode: both`).
* **Match joué** (en haut au centre) -- en remontant la saison avec les flèches, n'importe quel match précédent s'affiche de la même façon, avec son score et son badge de résultat. De nouveau empilé avec la carte classement (`display_mode: both`).
* **Prochain match** (en haut à droite, `display_mode: match`, par défaut) -- logos d'équipes, badge journée/poule cliquable, badges de classement, forme récente et lieu de la rencontre.
* **Carte classement** (sous les deux premières cartes de match) -- le tableau complet de la poule, avec votre équipe mise en évidence en orange, un petit logo par ligne, et un défilement horizontal sur petit écran.
* **Calendrier de la saison** (en bas à gauche) -- ouvert depuis le badge de journée : tous les matchs de la saison avec domicile/extérieur (`DOM` / `EXT`), date, score et un petit logo par ligne (`show_calendar_logos`). Votre équipe est mise en évidence.
* **Détail de la forme récente** (en bas au centre) -- ouvert en touchant la forme : les cinq derniers résultats sous forme de tuiles Victoire / Défaite / Nul, avec la série en cours.

## À venir

Certaines configurations ne sont pas encore illustrées ici :

* L'état **match en direct** (le badge rouge « En direct » et l'heure du coup d'envoi à la place du compte à rebours)
* `display_mode: standings` (carte classement seule)
* `logo_size: extra_large`
* Les variantes de `rank_badge_style` (`solid` / `none`)
* L'interface en anglais (toutes les captures actuelles sont en français)

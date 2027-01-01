[![English](https://img.shields.io/badge/Language-English-red)](README.md) [![Français](https://img.shields.io/badge/Langue-Fran%C3%A7ais-blue)](#)

> [!IMPORTANT]
> **Cette carte est désormais embarquée directement dans [FFBB Tracker](https://github.com/Adrien40/ha-ffbb-tracker).**
> Vous n'avez plus besoin d'installer ce dépôt séparément : installer ou mettre à jour **FFBB Tracker** sert et enregistre automatiquement la carte dans Home Assistant. Si vous aviez déjà installé `ha-ffbb-tracker-card` via HACS / Marketplace, vous pouvez le désinstaller sans rien perdre sur vos tableaux de bord.

# FFBB Tracker Card pour Home Assistant 🏀
[![hacs_badge](https://img.shields.io/badge/HACS-Custom-FF6B00.svg)](https://github.com/hacs/integration)
[![GitHub Release](https://img.shields.io/github/v/release/Adrien40/ha-ffbb-tracker-card)](https://github.com/Adrien40/ha-ffbb-tracker-card/releases)
[![License: GPL v3](https://img.shields.io/badge/Licence-GPLv3-blue.svg)](https://github.com/Adrien40/ha-ffbb-tracker-card/blob/main/LICENSE)

[![Validate](https://img.shields.io/github/actions/workflow/status/Adrien40/ha-ffbb-tracker-card/validate.yaml?branch=main&label=validate)](https://github.com/Adrien40/ha-ffbb-tracker-card/actions/workflows/validate.yaml)
[![HACS](https://img.shields.io/github/actions/workflow/status/Adrien40/ha-ffbb-tracker-card/hacs.yaml?branch=main&label=hacs)](https://github.com/Adrien40/ha-ffbb-tracker-card/actions/workflows/hacs.yaml)
[![CodeQL](https://img.shields.io/github/actions/workflow/status/Adrien40/ha-ffbb-tracker-card/codeql.yaml?branch=main&label=codeql)](https://github.com/Adrien40/ha-ffbb-tracker-card/actions/workflows/codeql.yaml)

Une **carte Lovelace moderne et interactive** pour Home Assistant, conçue spécialement pour afficher les rencontres, scores en direct, classements et statistiques de vos équipes suivies avec l'intégration [FFBB Tracker](https://github.com/Adrien40/ha-ffbb-tracker).

*Inspirée du design sportif officiel et optimisée pour une consultation rapide sur mobile comme sur tableau de bord mural.*

<p align="center">
  <img src="https://raw.githubusercontent.com/Adrien40/ha-ffbb-tracker-card/refs/heads/main/docs/screenshots/fr/card_preview.gif" width="485" alt="Aperçu FFBB Tracker Card">
</p>

<p align="center">📸 <a href="docs/SCREENSHOTS.fr.md">Plus de captures d'écran</a></p>

Si ce projet vous est utile, vous pouvez soutenir son développement 🙏

<a href="https://www.buymeacoffee.com/adrien40"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" width="160"></a>

---

## ⚡ Fonctionnalités principales

* 🏀 **Détection automatique des entités :** renseignez simplement n'importe quel capteur de l'équipe (prochain match, poule, classement...), la carte résout automatiquement l'ensemble des données associées. Elle les retrouve par le registre d'entités de Home Assistant (toutes les entités du même appareil), donc renommer des entités ou leur donner un identifiant personnalisé ne pose aucun problème ; quand le registre n'est pas fourni à la carte, elle se rabat sur la reconnaissance des noms d'entités.
* 🔄 **Carrousel dynamique de match :** parcourez tous les matchs de la saison avec les chevrons de navigation (ou touchez une ligne du calendrier pour y accéder directement). Sans calendrier, les chevrons basculent entre le dernier et le prochain match.
* ⏱️ **Affichage adaptatif de la rencontre :**
  * **Avant-match :** jour, date et heure du coup d'envoi, avec un badge « Jour de match » le jour de la rencontre (remplacé par « Reporté » si le match est reporté).
  * **Après-match :** score final grand format — votre score est en gras et dans la couleur d'accentuation pour une lecture immédiate, celui de l'adversaire reste plus discret — plus un badge de résultat plein à fort contraste (**Victoire**, **Défaite** ou **Nul**).
  * **Direct :** badge « En direct » avec point blanc pulsant et affichage de l'heure du match en cours (uniquement sur le match en cours ; les chevrons permettent de consulter les autres matchs entre-temps).
* 🥇 **Badges de classement podium :** mise en valeur visuelle automatique du Top 3 (or, argent, bronze) avec style au choix : bordure lumineuse (par défaut), plein métallique biseauté, ou neutre sans podium.
* 🎨 **Couleur d'accentuation personnalisable :** appliquez l'orange basket officiel par défaut, la couleur primaire de votre thème Home Assistant, ou n'importe quel code couleur hexadécimal (HEX) pour calquer la carte sur les couleurs réelles de votre club.
* 🗺️ **Guidage GPS direct :** un clic sur le gymnase lance immédiatement l'itinéraire dans Google Maps.
* 📅 **Ajout au calendrier :** un clic sur la date génère un événement Google Agenda prérempli avec l'horaire, les équipes et l'adresse de la salle.
* 🌐 **Lien officiel du club :** un clic sur le logo ouvre la page officielle de l'équipe sur le site de la FFBB (activé par défaut).
* 📊 **Modales interactives intégrées :**
  * **Classement complet :** un clic sur la pastille de position (`1er`, `4e`...) ouvre le tableau complet de la poule (points, joués, victoires, défaites, nuls) avec surlignage de votre équipe et de l'adversaire. Chaque ligne affiche le logo de l'équipe quand le capteur source en fournit un (voir le changelog de l'intégration FFBB Tracker).
  * **Calendrier de la saison :** un clic sur l'en-tête « Journée » ouvre la liste ordonnée de tous les matchs de la poule avec les scores passés et les matchs à venir.
  * **Détail de la forme :** un clic sur les badges de forme récente (ex. V, V, D, V, N) affiche le récapitulatif détaillé et la série active.
* 📱 **Formats compacts pour mobile :** deux formats de carte Match à hauteur fixe (*Face à face* et *Empilée*) pensés pour les tableaux de bord mobiles et le suivi multi-équipes, avec une barre d'infos optionnelle (classement, forme récente, salle).
* 🖼️ **Logos en filigrane :** logos des clubs affichés en arrière-plan avec masque radial elliptique adouci pour donner du relief sans arête brute.
* ⚙️ **Éditeur visuel complet en 3 onglets (`ha-form`) :** organisé en 3 onglets compacts (*Général*, *Apparence & Logos*, *Cartes & Liens*) avec bandeau d'aperçu d'équipe en direct, réparation d'entité renommée en 1 clic et sélecteur de couleur visuel — sans YAML obligatoire.
* 🔒 **100 % local & sécurisé :** aucune dépendance CDN distante - Lit est une dépendance npm suivie, intégrée au build.

> [!NOTE]
> **Logos et liens d'équipe dans le carrousel.** Pour chaque match, la carte utilise le logo et le lien portés par la ligne correspondante de l'attribut `calendar` du capteur poule (`home_logo`, `away_logo`, `home_url`, `away_url`). Quand une ligne ne les fournit pas, elle se rabat sur les capteurs du prochain et du dernier adversaire si leur `opponent_engagement_id` est celui de l'équipe, puis sur la ligne de classement de l'équipe (logos comme liens). Les équipes sont toujours identifiées par leur identifiant d'engagement FFBB, jamais en comparant des noms. Sans aucune donnée, le logo par défaut s'affiche plutôt que celui d'un autre club.

> [!NOTE]
> **Fuseau horaire.** Les dates et heures (y compris le badge « Jour de match » et les règles veille / lendemain) suivent le réglage de fuseau horaire de votre profil Home Assistant, comme le reste de l'interface : **Local** (par défaut) utilise le fuseau du navigateur, **Serveur** utilise celui de l'instance Home Assistant, et un fuseau nommé utilise ce fuseau. Pour que tous les appareils affichent le match à l'heure du club (par exemple 13h30 à Paris), réglez le fuseau du profil sur **Serveur** (Paramètres > Profil > Fuseau horaire), à condition que votre instance Home Assistant soit réglée sur ce fuseau.

---

## 🚀 Installation

[![Ouvrir dans HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=Adrien40&repository=ha-ffbb-tracker-card&category=plugin)

### 🧩 Prérequis

> [!IMPORTANT]
> Cette carte est une interface d'affichage : elle nécessite l'intégration **[FFBB Tracker](https://github.com/Adrien40/ha-ffbb-tracker)** pour fonctionner.
>
> 1. Installez et configurez d'abord **[FFBB Tracker](https://github.com/Adrien40/ha-ffbb-tracker)** pour générer vos entités (`sensor.*`).
> 2. Ajoutez ensuite cette carte à votre tableau de bord Lovelace.

### Via le Marketplace (Home Assistant à partir de la 2026.11)
Depuis la 2026.11, HACS est intégré à Home Assistant sous le nom de **Marketplace**. Ce dépôt n'étant pas (encore) dans son catalogue, ajoutez-le depuis son lien. Cliquez sur ce bouton pour ouvrir le Marketplace, puis continuez à l'étape 2 :

[![Ouvrir votre instance Home Assistant et afficher les dépôts personnalisés ajoutés au Marketplace.](https://my.home-assistant.io/badges/marketplace_repositories.svg)](https://my.home-assistant.io/redirect/marketplace_repositories/)

Ou ouvrez-le à la main (étape 1) :

1. Allez dans **Paramètres** > **Marketplace** (administrateurs uniquement). La première fois, lisez l'avertissement et acceptez-le.
2. Cliquez sur **Ajouter grâce à un lien**, en haut à droite.
3. Saisissez `https://github.com/Adrien40/ha-ffbb-tracker-card` puis cliquez sur **Ajouter**.
4. Recherchez **FFBB Tracker Card**, cliquez dessus, puis cliquez sur **Installer**, puis de nouveau sur **Installer** pour confirmer.
5. Rafraîchissez votre navigateur (ou rechargez les ressources Lovelace).

Les mises à jour apparaissent ensuite dans **Paramètres** > **Mises à jour**.

<details>
<summary><h4>Via HACS (Home Assistant jusqu'à la 2026.10)</h4></summary>

1. Ouvrez **HACS** dans Home Assistant.
2. Cliquez sur les trois points en haut à droite > **Dépôts personnalisés**.
3. Saisissez l'adresse : `https://github.com/Adrien40/ha-ffbb-tracker-card`
4. Sélectionnez le type **Tableau de bord** puis cliquez sur **Ajouter**.
5. Cliquez sur la fiche **FFBB Tracker Card** qui apparaît, puis sur **Télécharger**.
6. Rafraîchissez votre navigateur (ou rechargez les ressources Lovelace).

HACS ne peut plus être installé sur la 2026.11 et suivantes. Si vous l'utilisez déjà, rien à faire : Home Assistant le migre vers le Marketplace au démarrage qui suit la mise à jour, et la carte reste installée et continue de recevoir ses mises à jour.

</details>

<details>
<summary><h4>Manuelle</h4></summary>

1. Téléchargez l'archive source (`.zip` ou `.tar.gz`) de la dernière version depuis la page des [Releases](https://github.com/Adrien40/ha-ffbb-tracker-card/releases) et ouvrez son sous-dossier `dist/` (ne copiez **pas** les fichiers non packagés de `src/`).
2. Vérifiez que vous récupérez bien l'ensemble des éléments obligatoires depuis `dist/` :
   * `ha-ffbb-tracker-card.js` (la carte packagée, éditeur, Lit et traductions inclus)
   * Le dossier `brand/`, à garder comme **sous-dossier** juste à côté de `ha-ffbb-tracker-card.js` (la carte y charge son logo de secours au moment de l'affichage)
3. Copiez ces éléments depuis `dist/` dans le répertoire `/config/www/community/ha-ffbb-tracker-card/` de votre instance.
4. Accédez à **Paramètres** > **Tableaux de bord** > **Ressources**.
5. Ajoutez une nouvelle ressource :
   * **URL :** `/local/community/ha-ffbb-tracker-card/ha-ffbb-tracker-card.js`
   * **Type :** Module JavaScript
6. Redémarrez ou forcez l'actualisation de votre navigateur.

</details>

---

## ⚙️ Configuration

### Via l'éditeur graphique (UI)

1. Dans votre tableau de bord, cliquez sur **Modifier le tableau de bord** > **Ajouter une carte**.
2. Recherchez **FFBB Tracker Card**.
3. Sélectionnez votre équipe dans le sélecteur d'entité et ajustez les options visuelles selon vos préférences.

### Exemple YAML

```yaml
type: custom:ffbb-tracker-card
entity: sensor.mon_equipe_prochain_match_adversaire
custom_team_name: Basket Landes
logo_size: medium
logo_click_action: team_url
accent_color: default
default_match_view: auto
match_card_layout: full
compact_info_bar: false
show_title: true
title: ''
icon: mdi:basketball
show_header: true
show_rank: true
rank_badge_style: outline
show_match_card: true
show_stats_card: false
show_standings_card: false
stats_title: ''
stats_icon: mdi:chart-donut
show_stats_details: true
standings_title: ''
standings_icon: mdi:format-list-numbered
show_form: true
show_venue: true
show_watermark: true
disable_external_links: false
```

---

## 🛠️ Options de configuration

| Option | Type | Valeur par défaut | Description |
| :--- | :--- | :--- | :--- |
| `entity` | `string` | **Requis** | N'importe quelle entité capteur créée par l'intégration FFBB Tracker pour l'équipe. |
| `custom_team_name` | `string` | `""` | Nom personnalisé affiché à la place du nom officiel FFBB (ex. : `Buglose Pontonx`). |
| `logo_size` | `string` | `medium` | Taille des logos d'équipes : `small`, `medium`, `large` ou `extra_large`. |
| `logo_click_action` | `string` | `team_url` | Action au clic sur les logos du match : `team_url` (page officielle FFBB), `more-info` (fiche détaillée HA) ou `none`. |
| `default_match_view` | `string` | `auto` | Vue affichée initialement : `auto` (dernier match jusqu'à J+1), `next` (toujours le prochain) ou `last` (dernier match). |
| `match_card_layout` | `string` | `full` | Format de la carte Match : `full` (par défaut), `compact_symmetric` (*Face à face* : logos côte à côte, date/heure/score et statut centrés) ou `compact_aligned` (*Empilée* : liseré de statut, une ligne par équipe avec scores alignés). Les deux formats compacts ont une hauteur fixe d'une ligne Home Assistant (`64 px`) et conservent la navigation `<` / `>` entre les matchs. |
| `compact_info_bar` | `boolean` | `false` | Formats compacts uniquement : ajoute une barre inférieure de `30 px` avec votre classement, les badges de forme récente et la salle cliquable. La barre suit `show_rank`, `show_form` et `show_venue`. |
| `accent_color` | `string` | `default` | Style de la couleur d'accentuation : `default` (orange basket), `theme` (couleur primaire HA) ou `custom`. |
| `custom_accent_color` | `string` | `""` | Code couleur HEX si `accent_color: custom` (ex. : `#1e88e5`). |
| `show_title` | `boolean` | `true` | Affiche ou masque la barre de titre supérieure. |
| `title` | `string` | `""` | Titre personnalisé, affiché en préfixe devant le titre dynamique qui suit l'état du match (« Prochain match », « Match en direct », « Dernier match »). Laissez vide pour n'afficher que ce titre dynamique. |
| `icon` | `string` | `mdi:basketball` | Icône affichée à côté du titre. |
| `show_header` | `boolean` | `true` | Affiche l'en-tête avec la compétition, la poule et la journée interactive. |
| `show_rank` | `boolean` | `true` | Affiche la pastille interactive du classement de chaque équipe. |
| `rank_badge_style` | `string` | `outline` | Style visuel des badges de classement : `outline` (bordure or/argent/bronze par défaut), `solid` (plein métallique) ou `none` (neutre sans podium). |
| `standings_popup_detailed` | `boolean` | `false` | Affiche le tableau détaillé complet (mêmes colonnes que la carte Classement) dans la popup ouverte depuis les pastilles de classement, à la place du tableau simple (#, équipe, Pts, J G P N). |
| `show_match_card` | `boolean` | `true` | Affiche la carte Match principale. |
| `show_stats_card` | `boolean` | `false` | Affiche la carte Datas (statistiques d'équipe) avec les 3 jauges circulaires (% de victoires, points marqués, points encaissés) et la ligne de détails optionnelle (moyennes par match, différence, bilan dom./ext.). |
| `show_standings_card` | `boolean` | `false` | Affiche la carte Classement complète reprenant les colonnes FFBB (Pts, Rencontres J G P N, I, Pén., For., Déf., Pénalités Arb / Ent et Points M / E / D). Seule votre équipe est surlignée ; sur petit écran le tableau défile horizontalement avec rang et équipe épinglés. |
| `stats_title` | `string` | `""` | Titre personnalisé de la carte Datas (par défaut, « Datas de l'équipe » traduit si laissé vide). |
| `stats_icon` | `string` | `mdi:chart-donut` | Icône affichée à côté du titre de la carte Datas. |
| `show_stats_details` | `boolean` | `true` | Affiche les moyennes par match, la différence de points et le bilan domicile/extérieur sous les jauges de la carte Datas. |
| `colored_stats` | `boolean` | `false` | Applique des couleurs sémantiques aux jauges de la carte Datas (% de victoires en vert au-dessus de 50 %, couleur d'accent à 50 %, rouge en dessous de 50 % ; points encaissés en gris neutre). Par défaut, les 3 jauges utilisent la couleur d'accentuation. |
| `standings_title` | `string` | `""` | Titre personnalisé de la carte Classement (par défaut, « Classement » traduit si laissé vide). |
| `standings_icon` | `string` | `mdi:format-list-numbered` | Icône affichée à côté du titre de la carte Classement. |
| `show_form` | `boolean` | `true` | Affiche la forme récente (5 derniers matchs joués) sous forme de badges carrés, suivie de la série en cours (ex. `2V`). |
| `colored_form` | `boolean` | `false` | Colore les badges de forme récente : victoires en vert, défaites en rouge (les nuls gardent leur propre couleur). Par défaut, les badges sont neutres à lettres blanches. |
| `show_venue` | `boolean` | `true` | Affiche l'adresse de la salle avec le lien de navigation GPS en pied de carte. |
| `show_watermark` | `boolean` | `true` | Affiche les logos des clubs en filigrane en arrière-plan. |
| `show_calendar_logos` | `boolean` | `true` | Affiche un petit logo par ligne dans la modale du calendrier de la saison. |
| `show_standings_logos` | `boolean` | `true` | Affiche un petit logo par ligne dans les tableaux de classement (popup et carte Classement autonome). |
| `disable_external_links` | `boolean` | `false` | Empêche l'ouverture d'onglets externes (Google Maps, Google Agenda, pages officielles FFBB) au clic sur la salle, la date/heure ou les logos du match. Son activation bascule automatiquement `logo_click_action` sur `none` dans l'éditeur visuel, et re-sélectionner `team_url` désactive `disable_external_links`. Les modales internes et `more-info` restent actifs. |
| `display_mode` | `string` | — | **Déprécié** (sera retiré prochainement) : ancienne option (`match`, `standings`, `both`) encore convertie automatiquement lorsque les options `show_*_card` ne sont pas définies. |

---

## 🗑️ Désinstallation

1. Retirez la carte de vos tableaux de bord : passez chaque vue concernée en mode YAML (ou supprimez la carte via l'éditeur visuel) et supprimez le bloc `type: custom:ffbb-tracker-card` correspondant.
2. Si installée via le Marketplace : ouvrez **Paramètres** > **Marketplace**, ouvrez **FFBB Tracker Card**, cliquez sur les 3 points et choisissez **Désinstaller**. Si installée via HACS (avant la 2026.11) : ouvrez **HACS**, trouvez la fiche **FFBB Tracker Card** (les dépôts téléchargés sont listés en premier, ou utilisez la recherche), ouvrez son menu à trois points, puis sélectionnez **Supprimer**. HACS retire automatiquement la ressource associée.
3. Si installée manuellement :
   * Supprimez le dossier `/config/www/community/ha-ffbb-tracker-card/`.
   * Retirez la ressource correspondante dans **Paramètres** > **Tableaux de bord** > **Ressources**.
4. Rafraîchissez votre navigateur (ou forcez le rechargement des ressources Lovelace).

Cette carte ne crée aucun identifiant, jeton ou compte externe : il n'y a donc rien à révoquer ailleurs.

---

## 🌐 Langues supportées

La carte est entièrement disponible en **français** <img src="https://hatscripts.github.io/circle-flags/flags/fr.svg" width="16" valign="middle"> et en **anglais** <img src="https://hatscripts.github.io/circle-flags/flags/gb.svg" width="16" valign="middle"> (tous les libellés, modales et l'éditeur visuel).

Si vous souhaitez voir la carte traduite dans une autre langue ou contribuer à une traduction, vous pouvez ouvrir une [issue](https://github.com/Adrien40/ha-ffbb-tracker-card/issues) ou me contacter directement sur GitHub.

---

## 🧑‍💻 Développement

Ce projet utilise [esbuild](https://esbuild.github.io/) pour regrouper la carte en un seul fichier autonome, et [Vitest](https://vitest.dev/) pour les tests unitaires.

```bash
git clone https://github.com/Adrien40/ha-ffbb-tracker-card.git
cd ha-ffbb-tracker-card
npm install

npm test         # Lance les tests unitaires
npm run lint     # Vérifie le code avec ESLint
npm run build    # Génère dist/ha-ffbb-tracker-card.js
npm run watch    # Rebuild automatique pendant le développement
```

---

## 🤝 Contributions et support
Pour tout bug ou demande d'amélioration, merci d'ouvrir une [issue](https://github.com/Adrien40/ha-ffbb-tracker-card/issues) sur ce dépôt.

---

## ⚖️ Licence et avertissement
Projet sous licence **GPLv3**. Il s'agit d'un projet indépendant et open source, sans aucun lien officiel avec la Fédération Française de BasketBall (FFBB). L'utilisation de ce logiciel se fait sous votre propre responsabilité.

---

**Développé avec ❤️ par @Adrien40**

<a href="https://www.buymeacoffee.com/adrien40"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" width="180"></a>

<!-- Keywords: Home Assistant custom integration, FFBB, Basketball, basket, scores, standings, calendar, sports tracker, local automation -->

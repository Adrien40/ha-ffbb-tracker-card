[![Français](https://img.shields.io/badge/Langue-Fran%C3%A7ais-blue)](README.fr.md) [![English](https://img.shields.io/badge/Language-English-red)](#)

> [!IMPORTANT]
> **This card is now bundled directly inside [FFBB Tracker](https://github.com/Adrien40/ha-ffbb-tracker).**
> You no longer need to install this repository separately: installing or updating **FFBB Tracker** automatically serves and registers the card in Home Assistant. If you previously installed `ha-ffbb-tracker-card` via HACS / Marketplace, you can safely uninstall it without losing your dashboards.

# FFBB Tracker Card for Home Assistant 🏀
[![hacs_badge](https://img.shields.io/badge/HACS-Custom-FF6B00.svg)](https://github.com/hacs/integration)
[![GitHub Release](https://img.shields.io/github/v/release/Adrien40/ha-ffbb-tracker-card)](https://github.com/Adrien40/ha-ffbb-tracker-card/releases)
[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](https://github.com/Adrien40/ha-ffbb-tracker-card/blob/main/LICENSE)

[![Validate](https://img.shields.io/github/actions/workflow/status/Adrien40/ha-ffbb-tracker-card/validate.yaml?branch=main&label=validate)](https://github.com/Adrien40/ha-ffbb-tracker-card/actions/workflows/validate.yaml)
[![HACS](https://img.shields.io/github/actions/workflow/status/Adrien40/ha-ffbb-tracker-card/hacs.yaml?branch=main&label=hacs)](https://github.com/Adrien40/ha-ffbb-tracker-card/actions/workflows/hacs.yaml)
[![CodeQL](https://img.shields.io/github/actions/workflow/status/Adrien40/ha-ffbb-tracker-card/codeql.yaml?branch=main&label=codeql)](https://github.com/Adrien40/ha-ffbb-tracker-card/actions/workflows/codeql.yaml)

A **modern and interactive Lovelace card** for Home Assistant designed specifically to display fixtures, live scores, standings, and match statistics for your teams tracked with the [FFBB Tracker](https://github.com/Adrien40/ha-ffbb-tracker) integration.

*Inspired by official sports broadcast layouts and optimized for fast glanceability on mobile devices as well as wall-mounted dashboard tablets.*

<p align="center">
  <img src="https://raw.githubusercontent.com/Adrien40/ha-ffbb-tracker-card/refs/heads/main/docs/screenshots/en/card_preview.gif" width="485" alt="FFBB Tracker Card preview">
</p>

<p align="center">📸 <a href="docs/SCREENSHOTS.md">More screenshots</a></p>

If you find this project useful, you can support its development 🙏

<a href="https://www.buymeacoffee.com/adrien40"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" width="160"></a>

---

## ⚡ Key Features

* 🏀 **Automatic Entity Resolution:** Pick any single sensor belonging to the team (next match, pool, standings...), the card automatically detects and binds all related entities. It looks them up through Home Assistant's entity registry (every entity of the same device), so renaming entities or giving them custom entity IDs is fine; when the registry isn't available to the card, it falls back to recognising the entity names.
* 🔄 **Dynamic Match Carousel:** Step through every match of the season with the navigation chevrons (or tap a row of the season schedule to jump straight to it). Without a calendar, the chevrons toggle between the last and the next match.
* ⏱️ **Adaptive Match Display:**
  * **Pre-match:** Day, date, and tip-off time, plus a "Game day" badge on the day of the match (a "Postponed" badge replaces it when the fixture is postponed).
  * **Post-match:** Large final score display — your own team's number is bold and in the accent color so it's readable at a glance, the opponent's stays muted — plus a high-contrast solid outcome badge (**Win**, **Loss**, or **Draw**).
  * **Live:** "Live" badge with pulsing white dot and kickoff time display (only on the match in progress; the chevrons let you browse other matches meanwhile).
* 🥇 **Podium Rank Badges:** Automatic visual highlight for Top 3 rankings (gold, silver, bronze) with customizable styles: subtle glowing outline (default), beveled metallic solid, or neutral without podium colors.
* 🎨 **Configurable Accent Color:** Use default basketball orange, your active Home Assistant theme primary color, or any custom HEX code to match your club's jersey colors.
* 🗺️ **Direct GPS Navigation:** Tap the venue to launch direct turn-by-turn routing in Google Maps.
* 📅 **Add to Calendar:** Tap the date to create a prefilled Google Calendar event with tip-off time, teams, and gym address.
* 🌐 **Official Club Link:** Tap team logos to open the team's official page on the FFBB portal (enabled by default).
* 📊 **Built-in Interactive Modals:**
  * **Full Standings:** Tap rank badges (`1st`, `4th`...) to inspect the complete pool standings table (points, played, wins, losses, draws) with team and opponent highlights. Each row shows the team's logo when the source sensor provides one (see the FFBB Tracker integration changelog).
  * **Season Schedule:** Tap the "Round" header to browse the ordered schedule of all pool matches with past scores and upcoming fixtures.
  * **Form Details:** Tap the recent form badges (e.g. W, W, L, W, D) for match details and active streak counts.
* 📱 **Compact Mobile Layouts:** Two fixed-height Match card layouts (*Face to face* and *Stacked*) built for mobile dashboards and multi-team views, with an optional info bar (rank, recent form, venue).
* 🖼️ **Watermark Logos:** Background club logos rendered with a smooth elliptical radial mask to eliminate visible straight edges.
* ⚙️ **Complete 3-Tab Visual Editor (`ha-form`):** Organized into 3 compact tabs (*General*, *Appearance & Logos*, *Cards & Links*) with a live team preview banner, one-click renamed-entity repair, and a visual color picker — no mandatory YAML editing.
* 🔒 **100% Local & Secure:** Zero external CDN calls - Lit is a tracked npm dependency, bundled in at build time.

> [!NOTE]
> **Logos and team links in the carousel.** For each match, the card uses the logo and link carried by the matching row of the pool sensor's `calendar` attribute (`home_logo`, `away_logo`, `home_url`, `away_url`). When a row doesn't provide them, it falls back to the next and last opponent sensors if their `opponent_engagement_id` is the team's, then to the standings row of the team (for both logos and links). Teams are always identified by their FFBB engagement id, never by comparing names. Without any data, the default logo is shown rather than another club's logo.

> [!NOTE]
> **Time zone.** Dates and times (including the "Game day" badge and the day-before / day-after rules) follow the time zone setting of your Home Assistant profile, like the rest of the interface: **Local** (default) uses your browser's time zone, **Server** uses the Home Assistant instance's time zone, and a named zone uses that zone. If you want every device to show the match at the club's local time (for example 1:30 PM in Paris), set the profile's time zone to **Server** (Settings > Profile > Time zone), provided your Home Assistant instance is set to that zone.

---

## 🚀 Installation

[![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=Adrien40&repository=ha-ffbb-tracker-card&category=plugin)

### 🧩 Prerequisites

> [!IMPORTANT]
> This card is a frontend display: it requires the **[FFBB Tracker](https://github.com/Adrien40/ha-ffbb-tracker)** integration to work.
>
> 1. First, install and configure **[FFBB Tracker](https://github.com/Adrien40/ha-ffbb-tracker)** to generate your entities (`sensor.*`).
> 2. Then, add this card to your Lovelace dashboard.

### Via the Marketplace (Home Assistant 2026.11 and later)
Since 2026.11, HACS is built into Home Assistant as the **Marketplace**. This repository isn't (yet) in its catalog, so add it from its link. Click this button to open the Marketplace, then continue at step 2:

[![Open your Home Assistant instance and show the custom repositories you added to the Marketplace.](https://my.home-assistant.io/badges/marketplace_repositories.svg)](https://my.home-assistant.io/redirect/marketplace_repositories/)

Or open it by hand (step 1):

1. Go to **Settings** > **Marketplace** (administrators only). The first time, read the notice and accept it.
2. Click **Add from link** in the top-right corner.
3. Enter `https://github.com/Adrien40/ha-ffbb-tracker-card` and click **Add**.
4. Search for **FFBB Tracker Card**, open it, click **Install**, then **Install** again to confirm.
5. Refresh your browser cache (or reload Lovelace resources).

Updates then show up under **Settings** > **Updates**.

<details>
<summary><h4>Via HACS (Home Assistant up to 2026.10)</h4></summary>

1. Open **HACS** in Home Assistant.
2. Click the top-right three dots > **Custom repositories**.
3. Enter repository URL: `https://github.com/Adrien40/ha-ffbb-tracker-card`
4. Select category **Dashboard**, then click **Add**.
5. Click the **FFBB Tracker Card** entry that appears, then click **Download**.
6. Refresh your browser cache (or reload Lovelace resources).

HACS can no longer be installed on 2026.11 and later. If you already use it, nothing to do: Home Assistant migrates it to the Marketplace when it starts after the update, and the card stays installed and keeps receiving updates.

</details>

<details>
<summary><h4>Manual</h4></summary>

1. Download the source archive (`.zip` or `.tar.gz`) of the latest release from the [Releases](https://github.com/Adrien40/ha-ffbb-tracker-card/releases) page and open its `dist/` subfolder (do **not** copy the unbundled files from `src/`).
2. Verify that you are copying both required items from `dist/`:
   * `ha-ffbb-tracker-card.js` (the bundled card, including the editor, Lit, and translations)
   * The `brand/` folder, kept as a **subfolder** right next to `ha-ffbb-tracker-card.js` (the card loads its fallback logo from there at render time)
3. Copy those files from `dist/` into your `/config/www/community/ha-ffbb-tracker-card/` directory.
4. In Home Assistant, go to **Settings** > **Dashboards** > **Resources**.
5. Add a new resource:
   * **URL:** `/local/community/ha-ffbb-tracker-card/ha-ffbb-tracker-card.js`
   * **Type:** JavaScript Module
6. Restart or hard-refresh your browser.

</details>

---

## ⚙️ Configuration

### Via UI Editor

1. On your dashboard, click **Edit Dashboard** > **Add Card**.
2. Search for **FFBB Tracker Card**.
3. Select your team in the entity picker and customize visual options as needed.

### YAML Example

```yaml
type: custom:ffbb-tracker-card
entity: sensor.my_team_next_match_opponent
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

## 🛠️ Configuration Options

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `entity` | `string` | **Required** | Any sensor entity created by the FFBB Tracker integration for the team. |
| `custom_team_name` | `string` | `""` | Custom team label overriding official FFBB name (e.g., `Buglose Pontonx`). |
| `logo_size` | `string` | `medium` | Team logo size: `small`, `medium`, `large`, or `extra_large`. |
| `logo_click_action` | `string` | `team_url` | Action on match logos click: `team_url` (official FFBB page), `more-info` (HA dialog), or `none`. |
| `default_match_view` | `string` | `auto` | Initial match view: `auto` (last match until D+1), `next` (always upcoming), or `last` (last match). |
| `match_card_layout` | `string` | `full` | Match card layout: `full` (default), `compact_symmetric` (*Face to face*: side-by-side logos, centered date/time/score and status) or `compact_aligned` (*Stacked*: status stripe, one row per team with aligned scores). Both compact layouts have a fixed height of one Home Assistant row (`64 px`) and keep the `<` / `>` match navigation. |
| `compact_info_bar` | `boolean` | `false` | Compact layouts only: adds a `30 px` bottom bar with your rank, recent form badges and the clickable venue. The bar follows `show_rank`, `show_form` and `show_venue`. |
| `accent_color` | `string` | `default` | Accent color source: `default` (basketball orange), `theme` (HA primary color), or `custom`. |
| `custom_accent_color` | `string` | `""` | Custom HEX color code when `accent_color: custom` (e.g., `#1e88e5`). |
| `show_title` | `boolean` | `true` | Toggles the card title header. |
| `title` | `string` | `""` | Custom title, shown as a prefix in front of the dynamic default that follows the match state ("Next match", "Live match", "Last match"). Leave blank to show just that dynamic default. |
| `icon` | `string` | `mdi:basketball` | Icon displayed beside the title. |
| `show_header` | `boolean` | `true` | Displays competition, pool name, and clickable round header. |
| `show_rank` | `boolean` | `true` | Displays interactive rank badges for each team. |
| `rank_badge_style` | `string` | `outline` | Rank badge visual style: `outline` (gold/silver/bronze border by default), `solid` (metallic fill), or `none` (neutral without podium colors). |
| `standings_popup_detailed` | `boolean` | `false` | Shows the full detailed table (same columns as the Standings card) in the popup opened from the rank badges, instead of the simple one (#, team, Pts, P W L D). |
| `show_match_card` | `boolean` | `true` | Shows the main Match card. |
| `show_stats_card` | `boolean` | `false` | Shows the team statistics ("Datas") card with circular gauges (win %, points scored, points conceded) and optional details (averages per game, points difference, home/away record). |
| `show_standings_card` | `boolean` | `false` | Shows the full Standings card (Pts, Games P W L D, I, Pen., Forf., Def., Penalties Ref / Coach and Points F / A / D). Only your own team is highlighted; on narrow screens the table scrolls horizontally with pinned rank and team columns. |
| `stats_title` | `string` | `""` | Custom title for the Datas card (defaults to translated "Team stats" if left blank). |
| `stats_icon` | `string` | `mdi:chart-donut` | Icon displayed beside the Datas card title. |
| `show_stats_details` | `boolean` | `true` | Displays averages per game, points difference, and home/away record below the gauges on the Datas card. |
| `colored_stats` | `boolean` | `false` | Applies semantic colors to the Datas card gauges (win % green above 50%, accent at 50%, red below 50%; points conceded in neutral gray). By default, all 3 gauges use the accent color. |
| `standings_title` | `string` | `""` | Custom title for the Standings card (defaults to translated "Standings" if left blank). |
| `standings_icon` | `string` | `mdi:format-list-numbered` | Icon displayed beside the Standings card title. |
| `show_form` | `boolean` | `true` | Displays the recent form (last 5 games) as square badges, followed by the current streak (e.g. `2W`). |
| `colored_form` | `boolean` | `false` | Colors the recent form badges: wins in green, losses in red (draws keep their own color). By default, badges are neutral with white letters. |
| `show_venue` | `boolean` | `true` | Displays venue details with GPS navigation link in footer. |
| `show_watermark` | `boolean` | `true` | Shows faded team logo watermarks in background. |
| `show_calendar_logos` | `boolean` | `true` | Shows a small team logo per row in the season calendar modal. |
| `show_standings_logos` | `boolean` | `true` | Shows a small team logo per row in standings tables (popup and Standings card). |
| `disable_external_links` | `boolean` | `false` | Prevents opening external tabs (Google Maps, Google Calendar, official FFBB team pages) when clicking the venue, kickoff time, or match logos. Turning it on automatically switches `logo_click_action` to `none` in the visual editor, and re-selecting `team_url` turns `disable_external_links` back off. Internal popups and `more-info` dialogs stay active. |
| `display_mode` | `string` | — | **Deprecated** (to be removed soon): legacy 2-card option (`match`, `standings`, `both`) still migrated automatically when `show_*_card` options are not set. |

---

## 🗑️ Uninstallation

1. Remove the card from your dashboards: switch each affected view to YAML mode (or delete the card through the visual editor) and remove the corresponding `type: custom:ffbb-tracker-card` block.
2. If installed via the Marketplace: open **Settings** > **Marketplace**, open **FFBB Tracker Card**, click the 3 dots and select **Uninstall**. If installed via HACS (before 2026.11): open **HACS**, find the **FFBB Tracker Card** entry (downloaded repositories are listed first, or use the search field), open its three-dots menu, then select **Remove**. HACS automatically removes the associated resource.
3. If installed manually:
   * Delete the `/config/www/community/ha-ffbb-tracker-card/` folder.
   * Remove the corresponding resource under **Settings** > **Dashboards** > **Resources**.
4. Refresh your browser (or force-reload Lovelace resources).

This card never creates any credentials, tokens, or external accounts -- there's nothing to revoke elsewhere.

---

## 🌐 Supported Languages

The card is fully available in **French** <img src="https://hatscripts.github.io/circle-flags/flags/fr.svg" width="16" valign="middle"> and **English** <img src="https://hatscripts.github.io/circle-flags/flags/gb.svg" width="16" valign="middle"> (all labels, modals, and the visual editor).

If you would like to see the card translated into another language or contribute to a translation, feel free to open an [issue](https://github.com/Adrien40/ha-ffbb-tracker-card/issues) or contact me directly on GitHub.

---

## 🧑‍💻 Development

This project uses [esbuild](https://esbuild.github.io/) to bundle the card into a single self-contained file, and [Vitest](https://vitest.dev/) for unit tests.

```bash
git clone https://github.com/Adrien40/ha-ffbb-tracker-card.git
cd ha-ffbb-tracker-card
npm install

npm test         # Runs the unit tests
npm run lint     # Checks the code with ESLint
npm run build    # Generates dist/ha-ffbb-tracker-card.js
npm run watch    # Rebuilds automatically while developing
```

---

## 🤝 Contributions and Support
For bug reports or feature requests, please open an [issue](https://github.com/Adrien40/ha-ffbb-tracker-card/issues) on this repository.

---

## ⚖️ License and Disclaimer
This project is licensed under the **GPLv3**. It is an independent, open-source project and is not officially affiliated with the French Basketball Federation (FFBB). Use of this software is at your own discretion.

---

**Developed with ❤️ by @Adrien40**

<a href="https://www.buymeacoffee.com/adrien40"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" width="180"></a>

<!-- Keywords: Home Assistant custom integration, FFBB, Basketball, basket, scores, standings, calendar, sports tracker, local automation -->
